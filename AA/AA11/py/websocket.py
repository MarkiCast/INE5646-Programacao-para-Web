#!/usr/bin/env python3
import asyncio
import websockets
import json
import ssl
from datetime import datetime
import socket

clients = set()

# Handler para WebSockets do frontend
async def websocket_handler(websocket, path):

    clients.add(websocket)

    try:
        await websocket.send(json.dumps({
            'protocol': 'system',
            'content': 'Conectado ao server',
            'timestamp': datetime.now().isoformat()
        }))
        
        # Espera até cliente desconectar
        await websocket.wait_closed()
            
    except Exception as e:
        print(f"WebSocket error: {e}")
    finally:
        clients.remove(websocket)

# Handler para conexoes TCP
async def tcp_handler(reader, writer):
    addr = writer.get_extra_info('peername')
    
    try:
        data = await reader.read(1024)
        message = data.decode('utf-8').strip()
        #print(f"mensagem TCP: {message}")
        
        # Encaminha as mensagens para os WebSockets
        response = {
            'protocol': 'tcp',
            'content': message,
            'timestamp': datetime.now().isoformat(),
            'source': f'{addr[0]}:{addr[1]}'
        }

        await broadcast_to_websockets(response)

        # Envia o ACK para o cliente TCP
        writer.write(b"ACK: " + data)
        await writer.drain()
        
    except Exception as e:
        print(f"TCP error: {e}")
    finally:
        writer.close()

# Handler para coenxoes UDP
def udp_handler():

    sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    sock.bind(('0.0.0.0', 8081))
    
    while True:
        try:
            data, addr = sock.recvfrom(1024)
            message = data.decode('utf-8').strip()
            
            # Encaminha as mensagens para os WebSockets
            response = {
                'protocol': 'udp',
                'content': message,
                'timestamp': datetime.now().isoformat(),
                'source': f'{addr[0]}:{addr[1]}'
            }
            
            # Envia o ACK para o cliente UDP, devido a implementaçao do cliente
            ack_message = f"UDP ACK: {message}"
            sock.sendto(ack_message.encode('utf-8'), addr)
            
            # Envia a mensagem de forma segura, para não existir repetiçao entre as threads
            asyncio.run_coroutine_threadsafe(broadcast_to_websockets(response), loop)
                    
        except Exception as e:
            print(f"UDP error: {e}")

# Funçao de enivo das mensagens para os WebSockets
async def broadcast_to_websockets(message):
    message_json = json.dumps(message)

    # Lista para guardar clientes que desconectaram
    disconnected_clients = []
    
    # envia o payload para todos, os desconectados sao colocados na lista
    for client in clients:
        try:
            await client.send(message_json)
        except:
            disconnected_clients.append(client)
    
    # Remove clientes que desconectaram
    for client in disconnected_clients:
        clients.remove(client)

async def main():
    global loop
    loop = asyncio.get_event_loop()
    
    # Parte extra da tarefa, certificado SSL para uso de WSS
    # Certificado é o mesmo gerado para o servidor Apache
    ssl_context = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
    ssl_context.load_cert_chain('apache.crt', 'apache.key')
    
    
    # Inicia o server TCP na port 8080
    tcp_server = await asyncio.start_server(tcp_handler, "0.0.0.0", 8080)
    
    # Inicia o server UDP na porta 8081, em uma thread separada devido a problemas de bloqueio
    import threading
    udp_thread = threading.Thread(target=udp_handler, daemon=True)
    udp_thread.start()
    
    # Inicia o server Websocket na port 8082
    async with websockets.serve(websocket_handler, "0.0.0.0", 8082, ssl=ssl_context):
        await asyncio.Future()

if __name__ == "__main__":
    asyncio.run(main())
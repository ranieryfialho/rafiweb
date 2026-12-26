# Serviço de contato

`POST /api/contact` envia o formulário pelo Resend. Roda em Docker, na mesma rede do Nginx.

## Instalação na VPS

O proxy é o Nginx Proxy Manager, na rede Docker `wp-network`.

1. No Resend, confirme que `rafiweb.com.br` está verificado e crie uma chave só de envio.
2. Copie `Dockerfile`, `docker-compose.yml`, `package.json`, `handler.ts` e `server.ts` para `/root/rafiweb/contact` na VPS.
3. Crie o arquivo `.env` nessa pasta, com permissão 600:

       RESEND_API_KEY=
       CONTACT_TO=ranieryfialho@gmail.com
       CONTACT_FROM=Portfólio <contato@rafiweb.com.br>
       PROXY_NETWORK=wp-network

4. Suba com `docker compose up -d --build`.
5. No Nginx Proxy Manager, edite o host `rafiweb.com.br` e cole na aba Advanced:

       location = /api/contact {
           resolver 127.0.0.11 valid=30s;
           set $contact http://rafiweb-contact:8787;
           proxy_pass $contact;
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
           client_max_body_size 16k;
       }

   Com a variável, o Nginx continua de pé mesmo se este contêiner estiver parado. Não use "Custom locations", que não tem essa proteção.
   Se houver outro proxy ou CDN na frente, configure `real_ip` antes; senão o limite de envios vale para todos juntos.

6. Faça um envio de teste pelo site. Falhas do Resend aparecem em `docker logs rafiweb-contact`.

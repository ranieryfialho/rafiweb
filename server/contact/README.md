# Serviço de contato

`POST /api/contact` envia o formulário pelo Resend. Roda em Docker, na mesma rede do Nginx.

## Instalação na VPS

1. No Resend, verifique o domínio `rafiweb.com.br` (registros DNS) e crie uma chave só de envio.
2. Copie esta pasta para a VPS e crie o arquivo `.env`:

       RESEND_API_KEY=
       CONTACT_TO=ranieryfialho@gmail.com
       CONTACT_FROM=Portfólio <contato@rafiweb.com.br>

3. Descubra a rede do Nginx (`docker inspect <contêiner-nginx> -f '{{json .NetworkSettings.Networks}}'`) e suba:

       PROXY_NETWORK=<rede> docker compose up -d --build

4. No bloco `server` do Nginx:

       location = /api/contact {
           resolver 127.0.0.11 valid=30s;
           set $contact http://rafiweb-contact:8787;
           proxy_pass $contact;
           proxy_set_header X-Real-IP $remote_addr;
           client_max_body_size 16k;
       }

   Se houver outro proxy ou CDN na frente do Nginx, configure `real_ip` antes; senão o limite de envios vale para todos juntos.

5. Recarregue o Nginx e faça um envio de teste pelo site.

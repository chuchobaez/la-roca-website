# La Roca · demo privada

Proyecto Next.js independiente de los repositorios operativos de La Roca. Usá Node.js 24.

```sh
npm ci
npm run dev -- --port 3100
```

Abrí http://127.0.0.1:3100. El contenido se basa en el [sitio oficial](https://laroca.com.py/), su [carta](https://laroca.com.py/menu/) y su [presentación](https://laroca.com.py/sobre/). El formulario de reservas prepara los datos para enviarlos por WhatsApp al número publicado por el restaurante. También hay un enlace al formulario oficial. Las imágenes son ilustraciones fotográficas generadas para la demo.

La referencia de diseño fue [Din Tai Fung, People’s Voice de los Webby 2025 en Food & Drink](https://winners.webbyawards.com/2025/websites-and-mobile-sites/general-desktop-mobile-sites/food-drink/321436/din-tai-fung). La propuesta de La Roca usa su propia composición, redacción y recursos visuales.

## Video de portada

[Asado a fuego abierto, de Matias Luge](https://www.pexels.com/video/a-close-up-of-a-grill-with-meat-on-it-16834816/), bajo la [licencia de Pexels](https://www.pexels.com/license/). El video es ilustrativo. El servidor lo solicita a Pexels y el navegador lo descarga por completo antes de reproducirlo. La foto queda visible durante la descarga, si falla la conexión o al iniciar con movimiento reducido.


## Consultas por eventos

El formulario incluye un calendario para elegir la fecha tentativa. Funciona en simulación por defecto. Para probar correo real, copiá `.env.example` a `.env.local`, configurá `CONTACT_DELIVERY=brevo`, una clave de Brevo, un remitente verificado y tu buzón de prueba como destinatario. Reiniciá Next.js. La clave permanece en el servidor, y el correo de la persona se usa para responderle.

La reserva por WhatsApp abre un mensaje prearmado. El cliente lo revisa y lo envía desde WhatsApp. La mesa queda sujeta a confirmación del restaurante.
# la-roca-website

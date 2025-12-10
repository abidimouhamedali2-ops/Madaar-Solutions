import { useEffect } from 'react';

const TawkMessenger = () => {
    useEffect(() => {
        var Tawk_API = Tawk_API || {}, Tawk_LoadStart = new Date();
        (function () {
            var s1 = document.createElement("script"), s0 = document.getElementsByTagName("script")[0];
            s1.async = true;
            // REPLACE THIS URL with your specific Tawk.to widget URL
            // Example: https://embed.tawk.to/YOUR_PROPERTY_ID/YOUR_WIDGET_ID
            s1.src = 'https://embed.tawk.to/6758a08a49e2fd8dfef5e028/1ietm6d8q';
            s1.charset = 'UTF-8';
            s1.setAttribute('crossorigin', '*');
            s0.parentNode.insertBefore(s1, s0);
        })();
    }, []);

    return null;
};

export default TawkMessenger;

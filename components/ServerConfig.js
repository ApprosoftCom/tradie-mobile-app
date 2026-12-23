import Echo from 'laravel-echo';

const echoConfig = {
    broadcaster: 'pusher',
    key: 'c77d4321d17216152b6e',
    cluster: 'ap2',
    encrypted: true,
    forceTLS: false,
    wsHost: '10.0.2.2', // Set the correct host
    wsPort: 6001, // Set the correct port
    disableStats: true,
    enabledTransports: ['ws', 'wss'],
};

const echo = new Echo(echoConfig);

export default echo;

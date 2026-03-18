document.addEventListener('DOMContentLoaded', () => {
    const setStatus = (server, db) => {
        document.getElementById('server-status').textContent = server;
        document.getElementById('db-status').textContent = db;
    };

    fetch('/api/test')
        .then(res => res.json())
        .then(() => setStatus('✅ Connected', '✅ Connected'))
        .catch(err => {
            console.error('Error:', err);
            setStatus('❌ Connection Failed', '❌ Not Connected');
        });
});
const express = require('express');
const app = express();
const port = 3000;

const users = [
    {
        name: 'Alex',
        age: 28,
        photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop&ixlib-rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cHJvZmlsZSUyMHBpY3R1cmV8ZW58MHx8MHx8fDA%3D',
        bio: 'Loves hiking and dogs. Looking for adventure!'
    },
    {
        name: 'Jordan',
        age: 32,
        photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1000&auto=format&fit=crop&ixlib-rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZmlsZSUyMHBpY3R1cmV8ZW58MHx8MHx8fDA%3D',
        bio: 'Coffee enthusiast and aspiring chef. Let\'s cook something together.'
    }
];

app.use(express.static('.'));

app.get('/api/users', (req, res) => {
    res.json(users);
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});

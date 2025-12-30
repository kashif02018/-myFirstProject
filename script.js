document.addEventListener('DOMContentLoaded', async () => {
    const likeBtn = document.getElementById('like');
    const nopeBtn = document.getElementById('nope');
    const app = document.getElementById('app');

    let users = [];
    let currentUserIndex = 0;

    async function fetchUsers() {
        try {
            const response = await fetch('/api/users');
            users = await response.json();
        } catch (error) {
            console.error('Error fetching users:', error);
        }
    }

    function createProfileCard(user) {
        const profileCard = document.createElement('div');
        profileCard.classList.add('profile-card');
        profileCard.innerHTML = `
            <img src="${user.photo}" alt="${user.name}">
            <div class="profile-info">
                <h2>${user.name}, ${user.age}</h2>
                <p>${user.bio}</p>
            </div>
        `;
        return profileCard;
    }

    function showNextUser() {
        currentUserIndex++;
        if (currentUserIndex >= users.length) {
            currentUserIndex = 0; // Loop back to the first user
        }
        const nextUser = users[currentUserIndex];
        const newCard = createProfileCard(nextUser);
        app.insertBefore(newCard, app.querySelector('.actions'));
    }

    function handleSwipe(isLike) {
        const currentCard = document.querySelector('.profile-card');
        currentCard.classList.add(isLike ? 'swiping-right' : 'swiping-left');

        currentCard.addEventListener('transitionend', () => {
            currentCard.remove();
            showNextUser();
        }, { once: true });
    }

    likeBtn.addEventListener('click', () => {
        console.log('Liked!');
        handleSwipe(true);
    });

    nopeBtn.addEventListener('click', () => {
        console.log('Noped!');
        handleSwipe(false);
    });

    // Initial display
    await fetchUsers();
    if (users.length > 0) {
        const initialCard = createProfileCard(users[currentUserIndex]);
        app.insertBefore(initialCard, app.querySelector('.actions'));
    }
});
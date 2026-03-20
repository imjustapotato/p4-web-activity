function formatGreetingDateTime(now) {
    const hour = now.getHours();
    let partOfDay = 'Good Evening';

    if (hour < 12) {
        partOfDay = 'Good Morning';
    } else if (hour < 18) {
        partOfDay = 'Good Afternoon';
    }

    const dateText = now.toLocaleDateString(undefined, {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });

    const timeText = now.toLocaleTimeString(undefined, {
        hour: 'numeric',
        minute: '2-digit'
    });

    return `${partOfDay} | ${dateText} ${timeText}`;
}

function updateSharedHeaderAndFooter() {
    const now = new Date();
    const greetingText = formatGreetingDateTime(now);

    const greetingTargets = document.querySelectorAll('[data-dynamic-greeting]');
    greetingTargets.forEach((target) => {
        target.textContent = greetingText;
    });

    const yearNode = document.getElementById('currentYear');
    if (yearNode) {
        yearNode.textContent = now.getFullYear();
    }
}

updateSharedHeaderAndFooter();
setInterval(updateSharedHeaderAndFooter, 30000);

const keyMap = {
    '1': '1', '2': '2', '3': '3', '4': '4', '5': '5', '6': '6', '7': '7', '8': '8', '9': '9', '0': '0',
    'q': 'q', 'w': 'w', 'e': 'e', 'r': 'r', 't': 't', 'y': 'y', 'u': 'u', 'i': 'i', 'o': 'o', 'p': 'p',
    'a': 'a', 's': 's', 'd': 'd', 'f': 'f', 'g': 'g', 'h': 'h', 'j': 'j', 'k': 'k', 'l': 'l',
    'z': 'z', 'x': 'x', 'c': 'c', 'v': 'v', 'b': 'b', 'n': 'n', 'm': 'm'
};

document.addEventListener('keydown', (e) => {
    const key = e.key.toLowerCase();
    if (keyMap[key]) {
        e.preventDefault();
        const el = document.querySelector(`.key[data-note="${key}"]`);
        if (el) el.classList.add('active');
    }
});

document.addEventListener('keyup', (e) => {
    const key = e.key.toLowerCase();
    if (keyMap[key]) {
        const el = document.querySelector(`.key[data-note="${key}"]`);
        if (el) el.classList.remove('active');
    }
});

// Click support for mobile too
document.querySelectorAll('.key[data-note]').forEach(key => {
    key.addEventListener('mousedown', () => key.classList.add('active'));
    key.addEventListener('mouseup', () => key.classList.remove('active'));
    key.addEventListener('mouseleave', () => key.classList.remove('active'));
    key.addEventListener('touchstart', e => {
        e.preventDefault();
        key.classList.add('active');
    });
    key.addEventListener('touchend', () => key.classList.remove('active'));
});

console.log('🎹 guilty as sin? — Player ready. 95 BPM');

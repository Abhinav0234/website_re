const menu = document.querySelector('.menu');
const navigation = document.querySelector('#nav');

function toggleMenu(open) {
    navigation.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? 'Close' : 'Menu';
}

menu.addEventListener('click', () => {
    toggleMenu(!navigation.classList.contains('open'));
});

function closeOutsideMenu(event) {
    if (navigation.classList.contains('open') && event.target !== menu && !navigation.contains(event.target)) {
        toggleMenu(false);
    }
}

navigation.addEventListener('click', () => toggleMenu(false));
document.addEventListener('click', closeOutsideMenu);
document.addEventListener('focusin', closeOutsideMenu);

document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navigation.classList.contains('open')) {
        toggleMenu(false);
        menu.focus();
    }
});

const study = document.querySelector('.study');
if (study) {
    const images = study.querySelectorAll('img');
    const controls = document.querySelector('.controls');
    const number = controls.querySelector('.number');
    const title = controls.querySelector('.title');
    const [previous, next] = controls.querySelectorAll('button');
    let current = 0;

    function changeStudy(step) {
        images[current].hidden = true;
        images[current].classList.remove('enter');
        current = (current + step + images.length) % images.length;
        images[current].hidden = false;
        images[current].classList.add('enter');
        number.textContent = 'Fig. ' + String(current + 1).padStart(2, '0');
        title.textContent = images[current].dataset.title;
    }

    controls.hidden = false;
    previous.addEventListener('click', () => changeStudy(-1));
    next.addEventListener('click', () => changeStudy(1));
    controls.addEventListener('keydown', event => {
        if (event.key === 'ArrowLeft') changeStudy(-1);
        if (event.key === 'ArrowRight') changeStudy(1);
    });

    let start;
    study.addEventListener('pointerdown', event => {
        if (!event.isPrimary) return;
        study.setPointerCapture(event.pointerId);
        start = event.clientX;
    });
    study.addEventListener('pointerup', event => {
        if (!event.isPrimary || !study.hasPointerCapture(event.pointerId)) return;
        const distance = event.clientX - start;
        if (Math.abs(distance) > 40) changeStudy(distance < 0 ? 1 : -1);
    });
}

const diagram = document.querySelector('.schematic');
if (diagram) {
    const nodes = diagram.querySelectorAll('button');
    const descriptions = document.querySelectorAll('.readout > div');

    function selectNode(index) {
        nodes.forEach((node, position) => {
            node.setAttribute('aria-pressed', String(position === index));
            descriptions[position].hidden = position !== index;
        });
    }

    nodes.forEach((node, index) => {
        node.addEventListener('click', () => selectNode(index));
    });
    selectNode(0);
}

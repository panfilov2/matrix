const accordions = document.querySelectorAll('.base-accordion');
const matrix = document.querySelectorAll('.matrix')
const matrixLineContainers = document.querySelectorAll('.matrix__line-container')

const exntendSwitch = document.querySelector('.switch input')

const initAccordion = (accordion) => {
    const accordionTitle = accordion.querySelector('.base-accordion__title');

    accordionTitle.onclick = () => {
        if (accordion.classList.contains('active')) {
            accordion.classList.remove('active');
        } else {
            accordion.classList.add('active');
        }
    };
};

const initAccordions = () => {
    accordions.forEach(accordion => {
        initAccordion(accordion);
    });
};

const extendMatrix = () => {
    matrix.forEach(el => {
        el.classList.add('extended')
    })
}

const removeExtendMatrix = () => {
    matrix.forEach(el => {
        el.classList.remove('extended')
    })
}

const initExtendSwitch = () => {
    exntendSwitch.onchange = (e) => {
        if (e.target.checked) {
            extendMatrix()
        } else {
            removeExtendMatrix()
        }
    }
}

initExtendSwitch()
initAccordions();
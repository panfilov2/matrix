const accordions = document.querySelectorAll('.matrix__accordion');

const onResize = (accordions) => {
    accordions.forEach(accordion => {
        if (accordion.classList.contains('active')) {
            const accordionContent = accordion.querySelector('.matrix__accordion-content');
            const accordionLines = accordion.querySelectorAll('.matrix__line');

            let newAccordionContentHeight = 0;

            accordionLines.forEach(line => {
                newAccordionContentHeight += line.clientHeight; // Убрал унарный плюс, т.к. clientHeight всегда число
            });

            if (newAccordionContentHeight) {
                accordionContent.style.height = `${newAccordionContentHeight}px`; // Использовал template literals
            }
        }
    });
};

const initNestedAccordion = (parentAccordion, accordion) => {
    const accordionTitle = accordion.querySelector('.matrix__nested-accordion-title');
    const accordionContent = accordion.querySelector('.matrix__nested-accordion-content');

    const accordionContentHeight = accordionContent.scrollHeight;

    accordionTitle.onclick = () => {
        if (accordion.classList.contains('active')) {
            accordion.classList.remove('active');
            accordionContent.style.height = '0px';
            setTimeout(() => {
                accordionContent.removeAttribute('style');
                if (parentAccordion) {
                    recalculateParentHeight(parentAccordion);
                }
            }, 500);
        } else {
            accordion.classList.add('active');
            accordionContent.style.height = `${accordionContentHeight}px`;
            setTimeout(() => {
                if (parentAccordion) {
                    recalculateParentHeight(parentAccordion);
                }
            }, 500)
        }
    };
};

const recalculateParentHeight = (parentAccordion) => {
    if (parentAccordion) {
        const parentAccordionContent = parentAccordion.querySelector('.matrix__accordion-content');
        if (parentAccordionContent) {
            let newHeight = 0;
            //   const lines = parentAccordionContent.querySelectorAll('.matrix__line');
            //   lines.forEach(line => {
            //     newHeight += line.clientHeight;
            //   });

            const nestedAccordions = parentAccordionContent.querySelectorAll('.matrix__nested-accordion');
            nestedAccordions.forEach(nestedAccordion => {
                newHeight += nestedAccordion.scrollHeight;
                // if (nestedAccordion.classList.contains('active')) {
                //   const nestedContent = nestedAccordion.querySelector('.matrix__nested-accordion-content');
                //   if (nestedContent) {
                //   }
                // }
            });

            parentAccordionContent.style.height = `${newHeight}px`;
        }
    }
};

const initAccordion = (accordion) => {
    const accordionTitle = accordion.querySelector('.matrix__accordion-title');
    const accordionContent = accordion.querySelector('.matrix__accordion-content');

    const accordionContentHeight = accordionContent.scrollHeight;

    const nestedAccordions = accordion.querySelectorAll('.matrix__nested-accordion');

    nestedAccordions.forEach(nestedAccordion => {
        initNestedAccordion(accordion, nestedAccordion);
    });

    accordionTitle.onclick = () => {
        if (accordion.classList.contains('active')) {
            accordion.classList.remove('active');
            accordionContent.style.height = '0px';
            setTimeout(() => {
                accordionContent.removeAttribute('style');
            }, 300);
            nestedAccordions.forEach(nestedAccordion => {
                nestedAccordion.classList.remove('active')
                const nestedAccordionContent = nestedAccordion.querySelector('.matrix__nested-accordion-content')
                nestedAccordionContent.style.height = 0
            })
        } else {
            accordion.classList.add('active');
            accordionContent.style.height = `${accordionContentHeight}px`;
        }
    };
};

const initAccordions = () => {
    accordions.forEach(accordion => {
        initAccordion(accordion);
    });

    window.addEventListener('resize', () => onResize(accordions));
};

initAccordions();
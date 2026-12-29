import {menuBar} from './menubar.js';

const menubar = document.getElementById('menubar');
const rules = [];
var currentPage = 1;

window.addEventListener('load', () => {
    menuBar.init(menubar);

    [...document.querySelectorAll('div[data-menu]')].forEach((el) => {
        el.setAttribute('contenteditable', true);
        el.addEventListener('focus', (e) => {
            const target = e.currentTarget;
            [...document.querySelectorAll('.selected')].forEach((sel) => {
                sel.classList.toggle('selected', false)
            })
            target.classList.add('selected', true);
            menuBar.config(target);
        });
        el.addEventListener('unselect', (e) => {
            const target = e.currentTarget;
            target.classList.toggle('selected', false);
        })
        el.addEventListener('click', (e) => {
            e.stopPropagation();
        })
    });
    [...document.querySelectorAll('img[data-menu]')].forEach((img) => {
        img.addEventListener('click', (e) => {
            e.stopPropagation();
            [...document.querySelectorAll('.selected')].forEach((sel) => {
                sel.classList.toggle('selected', false)
            });
            [...document.querySelectorAll('img[data-menu]')].forEach((i) => {
                i.classList.toggle('selected', true);
            })
            menuBar.config(e.currentTarget);
        });
        img.addEventListener('unselect', (e) => {
            const target = e.currentTarget;
            target.classList.toggle('selected', false);
        })
        img.addEventListener('error', (e) => {
            e.target.style = 'display: none';
        })
    });
    document.querySelector('#prev').addEventListener('click', (e) => page('prev'));
    document.querySelector('#next').addEventListener('click', (e) => page('next'));

    const sheet = document.styleSheets.item(0);
    let rule = null;
    [...sheet.cssRules].every((r) => {
        if (r.constructor.name == 'CSSStyleRule' && r.selectorText == ':root') {
            rule = r;
            return false;
        }
        return true;
    })
    const sty = rule.style;
    for (let i = 0; i < sty.length; i++) {
        rules[sty[i]] = sty.getPropertyValue(sty[i]);
    }
    console.log(rules);

});

window.addEventListener('click', (e) => {
    document.getElementById('edit_dial').style.display = "none";
    const elem = document.querySelector('.selected');
    const ev = new CustomEvent("unselect");
    if (elem)
        elem.dispatchEvent(ev);
});

window.addEventListener('beforeprint', (e) => {
    currentPage = parseInt(document.querySelector('.current').id.at(-1));
    [...document.querySelectorAll('.dial')].forEach((e) => e.style = "display:none");
    [...document.querySelectorAll('.selected')].forEach((el) => el.classList.toggle('selected', false));
    [...document.querySelectorAll('.current')].forEach((el) => el.classList.toggle('current', false));
});

window.addEventListener('afterprint', (e) => {
    document.getElementById('buttons').style.display = "block";
    page(currentPage);
});

function page(n) {
    const bprev = document.querySelector('button#prev');
    const bnext = document.querySelector('button#next');
    const curr = document.querySelector('.current');
    var p;
    if (typeof n == 'string') {
        p = parseInt(curr.id.at(-1));
        p += (n == 'prev') ? -1 : 1;
    }
    else {
        p = n;
    }
    if (curr)
        curr.classList.remove('current');
    document.getElementById('page' + p).classList.toggle('current', true);
    if (p == 1)
        bprev.setAttribute('disabled', 'true');
    else
        bprev.removeAttribute('disabled');
    if (p == 4)
        bnext.setAttribute('disabled', 'true');
    else
        bnext.removeAttribute('disabled');
}

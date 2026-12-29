const edit_dial = document.getElementById('edit_dial');

class Trigger {
    constructor(id, label, step, min, max) {
        this.id = id;
        this.label = label;
        this.step = step;
        this.min = min;
        this.max = max;
    }

    set(inc) {
        const elem = document.querySelector('.selected');
        if (!elem) return;
        const cssvar = '--' + elem.getAttribute('cssvar') + '-' + this.id;
        const actual = this.value(cssvar);
        console.log(cssvar, actual);
        const matches = actual.match(/^([0-9\.]*)(.*)/);
        let value = parseFloat(matches[1]);
        if (inc) {
            if (value < this.max) {
                value += this.step;
            }
        } else {
            if (value > this.min) {
                value -= this.step;
            }
        }
        document.documentElement.style.setProperty(cssvar, value.toString() + 'px');
        document.getElementById('val' + this.id).innerHTML = '(' + value.toString() + 'px)';
    }

    value(varname) {
        return getComputedStyle(document.documentElement).getPropertyValue(varname);
    }
};

export const menuBar = {
    dial: edit_dial,
    init: function () {
        this.dial.style = "position: absolute;";
        for (const [key, trigger] of Object.entries(this.triggers)) {
            this.dial.appendChild(this.initTrigger(trigger));
        }
    },
    config: function (tg) {
        this.dial.style.display = 'block';
        const top = tg.getBoundingClientRect().y + window.pageYOffset;
        this.dial.style.top = top + 'px';
        const ids = tg.getAttribute('data-menu');
        [...this.dial.querySelectorAll('.attr')].forEach((el) => {
            el.style.display = 'none';
        });
        ids.split(' ').forEach((id) => {
            document.getElementById('val' + id).innerHTML = this.triggers[id].value(tg);
            this.dial.querySelector('#' + id).style.display = 'block';
        });
    },
    initTrigger: function (trigger) {
        const div = document.createElement('div');
        div.style = 'display: grid; grid-template-columns: auto auto auto auto; width: stretch; height: 1.5rem;';
        div.className = 'attr';
        div.id = trigger.id;
        const lbl = document.createElement('label');
        lbl.innerHTML = trigger.label;
        const btnInc = document.createElement('button');
        btnInc.innerText = '+';
        btnInc.addEventListener('click', (e) => {
            e.stopPropagation();
            trigger.set(true);
        });
        const btnDec = document.createElement('button');
        btnDec.innerText = '-';
        btnDec.addEventListener('click', (e) => {
            e.stopPropagation();
            trigger.set(false);
        });
        const val = document.createElement('label');
        val.style = "width: 6rem;";
        val.id = 'val' + trigger.id;
        div.appendChild(lbl);
        div.appendChild(btnDec);
        div.appendChild(btnInc);
        div.appendChild(val);
        return div;
    },
    triggers: {
        fsize: new Trigger('fsize', 'Taille police', 1, 8, 28),
        lheight: new Trigger('lheight', 'Hauteur lignes', 1, 10, 25),
        botmargin: new Trigger('botmargin', 'Marge basse', 2, 2, 12),
        isize: new Trigger('isize', 'Taille images', 2, 110, 200)
    },
}

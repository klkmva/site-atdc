const edit_dial = document.getElementById('edit_dial');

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
        console.log(ids);
        ids.split(' ').forEach((id) => {
            console.log(id);
            document.getElementById('val' + id).innerHTML = this.triggers[id].getValue(tg);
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
        fsize: {
            'id': 'fsize',
            'label': "Taille police",
            'property': "font-size",
            'step': 1,
            'min': 8,
            'max': 28,
            'set': function (inc) {
                const elem = document.querySelector('.selected');
                if (!elem) return;
                const actual = window.getComputedStyle(elem).getPropertyValue(this.property);
                const matches = actual.match(/^([0-9\.]*)(.*)/);
                let value = parseFloat(matches[1]);
                if (inc) {
                    if (value < this.max) {
                        value += this.step;
                        elem.style[this.property] = value.toString() + 'px';
                    }
                } else {
                    if (value > this.min) {
                        value -= this.step;
                        elem.style[this.property] = value.toString() + 'px';
                    }
                }
                document.getElementById('val' + this.id).innerHTML = '(' + value.toString() + 'px)';
            },
            'getValue': function (el) {
                return window.getComputedStyle(el).getPropertyValue(this.property);
            },
        },
        lheight: {
            'id': 'lheight',
            'label': "Hauteur ligne",
            'property': "line-height",
            'step': 1,
            'min': null,
            'max': null,
            'set': function (inc) {
                const elem = document.querySelector('.selected');
                if (!elem) return;
                const fsize = window.getComputedStyle(elem).getPropertyValue('font-size');
                const m = fsize.match(/^([0-9\.]*)(.*)/);
                const f = m[1];
                this.max = f * 1.5;
                this.min = f;
                let actual = this.getValue(elem);
                const matches = actual.match(/^([0-9\.]*)(.*)/);
                let value = parseFloat(matches[1]);
                if (inc) {
                    if (value < this.max) {
                        value += this.step;
                        elem.style[this.property] = value.toString() + 'px';
                    }
                } else {
                    if (value > this.min) {
                        value -= this.step;
                        elem.style[this.property] = value.toString() + 'px';
                    }
                }
                document.getElementById('val' + this.id).innerHTML = '(' + value.toString() + 'px)';
            },
            'getValue': function (el) {
                var actual = window.getComputedStyle(el).getPropertyValue(this.property);
                if (actual == 'normal') {
                    el.style[this.property] = "1.2";
                    actual = window.getComputedStyle(el).getPropertyValue(this.property);
                }
                return actual;
            },
        },
        topmargin: {
            'id': 'topmargin',
            'label': "Marge haute",
            'property': "margin-top",
            'step': 2,
            'min': 2,
            'max': 12,
            'applyto': 'p',
            'set': function (inc) {
                const elem = document.querySelector('.selected');
                const val = this.getValue(elem);
                if (val) {
                    const matches = val.match(/^([0-9\.]*)(.*)/);
                    var value = parseFloat(matches[1]);
                    if (inc) {
                        if (value < this.max) {
                            value += this.step;
                        }
                    } else {
                        if (value > this.min) {
                            value -= this.step;
                        }
                    }
                    [...elem.querySelectorAll(this.applyto)].forEach((p) => {
                        p.style[this.property] = value.toString() + 'px';
                    })
                }
                document.getElementById('val' + this.id).innerHTML = '(' + value.toString() + 'px)';
            },
            'getValue': function (el) {
                const sel = el.querySelector(this.applyto);
                if (sel)
                    return window.getComputedStyle(sel).getPropertyValue(this.property);
                else
                    return null;
            },
        },
        botmargin: {
            'id': 'botmargin',
            'label': "Marge basse",
            'property': "margin-bottom",
            'step': 2,
            'min': 2,
            'max': 12,
            'applyto': 'p',
            'set': function (inc) {
                const elem = document.querySelector('.selected');
                const val = this.getValue(elem);
                if (val) {
                    const matches = val.match(/^([0-9\.]*)(.*)/);
                    var value = parseFloat(matches[1]);
                    if (inc) {
                        if (value < this.max) {
                            value += this.step;
                        }
                    } else {
                        if (value > this.min) {
                            value -= this.step;
                        }
                    }
                    [...elem.querySelectorAll(this.applyto)].forEach((p) => {
                        p.style[this.property] = value.toString() + 'px';
                    })
                }
                document.getElementById('val' + this.id).innerHTML = '(' + value.toString() + 'px)';
            },
            'getValue': function (el) {
                const sel = el.querySelector(this.applyto);
                if (sel)
                    return window.getComputedStyle(sel).getPropertyValue(this.property);
                else
                    return null;
            },
        },
        isize: {
            'id': 'isize',
            'label': "Taille image",
            'property': "--article-img-height",
            'step': 2,
            'min': 110,
            'max': 200,
            'set': function (inc) {
                const actual = this.getValue()
                const matches = actual.match(/^([0-9\.]*)(.*)/);
                let value = parseFloat(matches[1]);
                if (inc) {
                    if (value < this.max) {
                        value += this.step;
                        document.documentElement.style.setProperty(this.property, value.toString() + 'px');
                    }
                } else {
                    if (value > this.min) {
                        value -= this.step;
                        document.documentElement.style.setProperty(this.property, value.toString() + 'px');
                    }
                }
                document.getElementById('val' + this.id).innerHTML = '(' + value.toString() + 'px)';
            },
            'getValue': function () {
                return getComputedStyle(document.documentElement).getPropertyValue(this.property);
            },
        },
    },
}

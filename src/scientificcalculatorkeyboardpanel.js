import { View } from '@ckeditor/ckeditor5-ui';

export default class ScientificCalculatorKeyboardPanelView extends View {
    constructor(editor) {
        super(editor.locale);

        this.editor = editor;

        this.set('isVisible', false);

        this.setTemplate({
            tag: 'div',
            attributes: {
                class: [
                    'ck-scientific-calculator-panel',
                    this.bindTemplate.if('isVisible', 'ck-hidden', value => !value)
                ]
            }
        });
    }

    render() {
        super.render();

        const t = this.editor.t;

        const container = this.element;

        const tabContainer = document.createElement('div');
        tabContainer.className = 'ck-calculator-tabs';

        const tabs = [
            { id: 'basic', label: t('Basic') },
            { id: 'functions', label: t('Functions') },
            { id: 'greek', label: t('Greek Letters') },
            { id: 'relations', label: t('Relations & Arrows') },
            { id: 'advanced', label: t('Advanced') }
        ];

        tabs.forEach((tab, index) => {
            const tabButton = document.createElement('button');
            tabButton.textContent = tab.label;
            tabButton.className = 'ck-calculator-tab';
            tabButton.dataset.tab = tab.id;
            if (index === 0) tabButton.classList.add('active');

            tabButton.addEventListener('click', (e) => {
                e.preventDefault();
                document.querySelectorAll('.ck-calculator-tab').forEach(t => t.classList.remove('active'));
                tabButton.classList.add('active');
                this._showTabContent(tab.id, keyboardContainer);
            });

            tabContainer.appendChild(tabButton);
        });

        container.appendChild(tabContainer);

        const keyboardContainer = document.createElement('div');
        keyboardContainer.className = 'ck-calculator-keyboard';
        container.appendChild(keyboardContainer);

        this._showTabContent('basic', keyboardContainer);
    }

    _showTabContent(tabId, container) {
        container.innerHTML = '';

        const symbolSets = this._getSymbolSets();
        const symbols = symbolSets[tabId] || [];

        const grid = document.createElement('div');
        grid.className = 'ck-calculator-grid';

        symbols.forEach(symbol => {
            const button = document.createElement('button');
            button.className = 'ck-calculator-symbol';
            button.textContent = symbol.display;
            button.title = symbol.latex;
            button.setAttribute('aria-label', symbol.latex);

            button.addEventListener('click', (e) => {
                e.preventDefault();

                if (symbol.latex === 'CLEAR') {
                    return;
                }

                const editor = this.editor;
                editor.model.change(writer => {
                    const mathElement = writer.createElement('mathInline', { latex: symbol.latex });
                    editor.model.insertContent(mathElement);

                    if (symbol.latex.includes('{}')) {
                        const position = writer.createPositionBefore(mathElement).getShiftedBy(symbol.latex.indexOf('{}') + 1);
                        writer.setSelection(position);
                    }
                });
            });

            grid.appendChild(button);
        });

        container.appendChild(grid);
    }

    _getSymbolSets() {
        return {
            basic: [
                { display: '7', latex: '7' },
                { display: '8', latex: '8' },
                { display: '9', latex: '9' },
                { display: '÷', latex: '\\div' },
                { display: '×', latex: '\\times' },
                { display: 'C', latex: 'CLEAR' },
                
                { display: '4', latex: '4' },
                { display: '5', latex: '5' },
                { display: '6', latex: '6' },
                { display: '+', latex: '+' },
                { display: '−', latex: '-' },
                { display: '±', latex: '\\pm' },
                
                { display: '1', latex: '1' },
                { display: '2', latex: '2' },
                { display: '3', latex: '3' },
                { display: '(', latex: '(' },
                { display: ')', latex: ')' },
                { display: '!', latex: '!' },
                
                { display: '0', latex: '0' },
                { display: '.', latex: '.' },
                { display: '^', latex: '^' },
                { display: '_', latex: '_' },
                { display: '√', latex: '\\sqrt{}' },
                { display: 'ⁿ√', latex: '\\sqrt[]{}' },
                
                { display: 'x²', latex: '^{2}' },
                { display: 'xⁿ', latex: '^{n}' },
                { display: '1/x', latex: '\\frac{1}{}' },
                { display: 'a/b', latex: '\\frac{}{}' },
                { display: '|x|', latex: '\\left|\\right|' },
                { display: '⌊x⌋', latex: '\\lfloor \\rfloor' }
            ],
            
            functions: [
                { display: 'sin', latex: '\\sin' },
                { display: 'cos', latex: '\\cos' },
                { display: 'tan', latex: '\\tan' },
                { display: 'cot', latex: '\\cot' },
                { display: 'sec', latex: '\\sec' },
                { display: 'csc', latex: '\\csc' },
                
                { display: 'arcsin', latex: '\\arcsin' },
                { display: 'arccos', latex: '\\arccos' },
                { display: 'arctan', latex: '\\arctan' },
                { display: 'sinh', latex: '\\sinh' },
                { display: 'cosh', latex: '\\cosh' },
                { display: 'tanh', latex: '\\tanh' },
                
                { display: 'log', latex: '\\log' },
                { display: 'ln', latex: '\\ln' },
                { display: 'lg', latex: '\\lg' },
                { display: 'exp', latex: '\\exp' },
                { display: 'e', latex: 'e' },
                { display: 'π', latex: '\\pi' },
                
                { display: '∞', latex: '\\infty' },
                { display: '∑', latex: '\\sum' },
                { display: '∏', latex: '\\prod' },
                { display: '∫', latex: '\\int' },
                { display: '∬', latex: '\\iint' },
                { display: '∮', latex: '\\oint' },
                
                { display: 'lim', latex: '\\lim' },
                { display: 'max', latex: '\\max' },
                { display: 'min', latex: '\\min' },
                { display: 'sup', latex: '\\sup' },
                { display: 'inf', latex: '\\inf' },
                { display: 'gcd', latex: '\\gcd' },
                
                { display: 'det', latex: '\\det' },
                { display: 'dim', latex: '\\dim' },
                { display: 'ker', latex: '\\ker' },
                { display: 'deg', latex: '\\deg' },
                { display: 'arg', latex: '\\arg' },
                { display: 'C', latex: 'CLEAR' }
            ],
            
            greek: [
                { display: 'α', latex: '\\alpha' },
                { display: 'β', latex: '\\beta' },
                { display: 'γ', latex: '\\gamma' },
                { display: 'δ', latex: '\\delta' },
                { display: 'ε', latex: '\\epsilon' },
                { display: 'ζ', latex: '\\zeta' },
                
                { display: 'η', latex: '\\eta' },
                { display: 'θ', latex: '\\theta' },
                { display: 'ι', latex: '\\iota' },
                { display: 'κ', latex: '\\kappa' },
                { display: 'λ', latex: '\\lambda' },
                { display: 'μ', latex: '\\mu' },
                
                { display: 'ν', latex: '\\nu' },
                { display: 'ξ', latex: '\\xi' },
                { display: 'ο', latex: 'o' },
                { display: 'π', latex: '\\pi' },
                { display: 'ρ', latex: '\\rho' },
                { display: 'σ', latex: '\\sigma' },
                
                { display: 'τ', latex: '\\tau' },
                { display: 'υ', latex: '\\upsilon' },
                { display: 'φ', latex: '\\phi' },
                { display: 'χ', latex: '\\chi' },
                { display: 'ψ', latex: '\\psi' },
                { display: 'ω', latex: '\\omega' },
                
                { display: 'Γ', latex: '\\Gamma' },
                { display: 'Δ', latex: '\\Delta' },
                { display: 'Θ', latex: '\\Theta' },
                { display: 'Λ', latex: '\\Lambda' },
                { display: 'Ξ', latex: '\\Xi' },
                { display: 'Π', latex: '\\Pi' },
                
                { display: 'Σ', latex: '\\Sigma' },
                { display: 'Φ', latex: '\\Phi' },
                { display: 'Ψ', latex: '\\Psi' },
                { display: 'Ω', latex: '\\Omega' },
                { display: 'ϵ', latex: '\\varepsilon' },
                { display: 'C', latex: 'CLEAR' }
            ],
            
            relations: [
                { display: '<', latex: '<' },
                { display: '>', latex: '>' },
                { display: '≤', latex: '\\leq' },
                { display: '≥', latex: '\\geq' },
                { display: '=', latex: '=' },
                { display: '≠', latex: '\\neq' },
                
                { display: '≈', latex: '\\approx' },
                { display: '≡', latex: '\\equiv' },
                { display: '∼', latex: '\\sim' },
                { display: '≃', latex: '\\simeq' },
                { display: '≅', latex: '\\cong' },
                { display: '∝', latex: '\\propto' },
                
                { display: '←', latex: '\\leftarrow' },
                { display: '→', latex: '\\rightarrow' },
                { display: '↔', latex: '\\leftrightarrow' },
                { display: '⇐', latex: '\\Leftarrow' },
                { display: '⇒', latex: '\\Rightarrow' },
                { display: '⇔', latex: '\\Leftrightarrow' },
                
                { display: '↑', latex: '\\uparrow' },
                { display: '↓', latex: '\\downarrow' },
                { display: '↕', latex: '\\updownarrow' },
                { display: '⇑', latex: '\\Uparrow' },
                { display: '⇓', latex: '\\Downarrow' },
                { display: '⇕', latex: '\\Updownarrow' },
                
                { display: '↗', latex: '\\nearrow' },
                { display: '↘', latex: '\\searrow' },
                { display: '↙', latex: '\\swarrow' },
                { display: '↖', latex: '\\nwarrow' },
                { display: '↦', latex: '\\mapsto' },
                { display: 'C', latex: 'CLEAR' }
            ],
            
            advanced: [
                { display: '{', latex: '\\{' },
                { display: '}', latex: '\\}' },
                { display: '[', latex: '[' },
                { display: ']', latex: ']' },
                { display: '⟨', latex: '\\langle' },
                { display: '⟩', latex: '\\rangle' },
                
                { display: '∅', latex: '\\emptyset' },
                { display: '∈', latex: '\\in' },
                { display: '∉', latex: '\\notin' },
                { display: '⊂', latex: '\\subset' },
                { display: '⊃', latex: '\\supset' },
                { display: '⊆', latex: '\\subseteq' },
                
                { display: '⊇', latex: '\\supseteq' },
                { display: '∪', latex: '\\cup' },
                { display: '∩', latex: '\\cap' },
                { display: '∖', latex: '\\setminus' },
                { display: '×', latex: '\\times' },
                { display: '⊕', latex: '\\oplus' },
                
                { display: '⊗', latex: '\\otimes' },
                { display: '∀', latex: '\\forall' },
                { display: '∃', latex: '\\exists' },
                { display: '∄', latex: '\\nexists' },
                { display: '∧', latex: '\\wedge' },
                { display: '∨', latex: '\\vee' },
                
                { display: '¬', latex: '\\neg' },
                { display: 'ℕ', latex: '\\mathbb{N}' },
                { display: 'ℤ', latex: '\\mathbb{Z}' },
                { display: 'ℚ', latex: '\\mathbb{Q}' },
                { display: 'ℝ', latex: '\\mathbb{R}' },
                { display: 'ℂ', latex: '\\mathbb{C}' },
                
                { display: '∂', latex: '\\partial' },
                { display: '∇', latex: '\\nabla' },
                { display: '∠', latex: '\\angle' },
                { display: '⊥', latex: '\\perp' },
                { display: '∥', latex: '\\parallel' },
                { display: 'C', latex: 'CLEAR' }
            ]
        };
    }
}
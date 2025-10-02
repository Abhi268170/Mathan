import { Plugin } from '@ckeditor/ckeditor5-core';
import ScientificCalculatorKeyboardUI from './scientificcalculatorkeyboardui';

function wrapPlaceholders(latex) {
    const regex = /{\\w+}/g;
    const parts = latex.split(regex);
    const matches = latex.match(regex);

    const fragment = document.createDocumentFragment();

    parts.forEach((part, i) => {
        if (part) {
            fragment.appendChild(document.createTextNode(part));
        }

        if (matches && matches[i]) {
            const placeholder = matches[i].substring(1, matches[i].length - 1);
            const span = document.createElement('span');
            span.contentEditable = true;
            span.textContent = placeholder;
            fragment.appendChild(span);
        }
    });

    return fragment;
}

export default class ScientificCalculatorKeyboard extends Plugin {
    static get requires() {
        return [ ScientificCalculatorKeyboardUI ];
    }

    static get pluginName() {
        return 'ScientificCalculatorKeyboard';
    }

    init() {
        this._defineSchema();
        this._defineConverters();
    }

    _defineSchema() {
        const schema = this.editor.model.schema;

        schema.register('mathInline', {
            allowWhere: '$text',
            isInline: true,
            isObject: true,
            allowAttributes: ['latex']
        });
    }

    _defineConverters() {
        const editor = this.editor;
        const conversion = editor.conversion;

        // Upcast converter (data to model)
        conversion.for('upcast').elementToElement({
            view: {
                name: 'span',
                classes: 'math-inline'
            },
            model: (viewElement, { writer }) => {
                const latex = viewElement.getAttribute('data-latex');
                return writer.createElement('mathInline', { latex });
            }
        });

        // Downcast converter (model to editing view)
        conversion.for('editingDowncast').elementToElement({
            model: 'mathInline',
            view: (modelElement, { writer }) => {
                const latex = modelElement.getAttribute('latex');
                const span = writer.createContainerElement('span', {
                    class: 'math-inline',
                    'data-latex': latex
                });

                const innerSpan = writer.createRawElement('span', {
                    class: 'math-tex'
                }, function(domElement) {
                    if (window.MathJax) {
                        window.MathJax.tex2chtmlPromise(latex, {display: false})
                            .then((node) => {
                                domElement.innerHTML = '';
                                domElement.appendChild(node);
                            })
                            .catch((err) => {
                                console.error('MathJax conversion error:', err);
                                domElement.textContent = latex;
                            });
                    } else {
                        domElement.textContent = latex;
                    }
                });

                writer.insert(writer.createPositionAt(span, 0), innerSpan);

                return span;
            }
        });

        // Downcast converter (model to data view)
        conversion.for('dataDowncast').elementToElement({
            model: 'mathInline',
            view: (modelElement, { writer }) => {
                const latex = modelElement.getAttribute('latex');
                return writer.createContainerElement('span', {
                    class: 'math-inline',
                    'data-latex': latex
                }, {
                    renderUnsafeAttributes: ['data-latex']
                });
            }
        });
    }
}

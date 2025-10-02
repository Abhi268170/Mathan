import { Plugin } from '@ckeditor/ckeditor5-core';
import { ButtonView } from '@ckeditor/ckeditor5-ui';
import calculatorIcon from './icons/calculator.svg';
import ScientificCalculatorKeyboardPanelView from './scientificcalculatorkeyboardpanel';
import './theme/scientificcalculator.css';

export default class ScientificCalculatorKeyboardUI extends Plugin {
    static get pluginName() {
        return 'ScientificCalculatorKeyboardUI';
    }

    init() {
        const editor = this.editor;
        const t = editor.t;

        const panelView = new ScientificCalculatorKeyboardPanelView(editor);

        editor.ui.componentFactory.add('scientificCalculatorKeyboard', locale => {
            const view = new ButtonView(locale);

            view.set({
                label: t('Scientific Calculator'),
                icon: calculatorIcon,
                tooltip: true,
                isToggleable: true
            });

            // Bind the button's isOn state to the panel's isVisible property.
            view.bind('isOn').to(panelView, 'isVisible');

            // Toggle the panel's visibility when the button is executed.
            view.on('execute', () => {
                panelView.isVisible = !panelView.isVisible;
            });

            return view;
        });

        this.listenTo(editor.ui, 'ready', () => {
            panelView.render();

            // Add the panel to the editor's UI.
            editor.ui.view.body.add(panelView);

            // Hide the panel when the editor loses focus.
            this.listenTo(editor.ui, 'update', () => {
                if (!editor.ui.focusTracker.isFocused) {
                    panelView.isVisible = false;
                }
            });
        });
    }
}
import { ClassicEditor } from '@ckeditor/ckeditor5-editor-classic/src/classiceditor';
import { Essentials } from '@ckeditor/ckeditor5-essentials/src/essentials';
import { Paragraph } from '@ckeditor/ckeditor5-paragraph/src/paragraph';
import { Bold } from '@ckeditor/ckeditor5-basic-styles/src/bold';
import { Italic } from '@ckeditor/ckeditor5-basic-styles/src/italic';

import ScientificCalculatorKeyboard from './src/scientificcalculatorkeyboard';
import './src/theme/scientificcalculator.css';

ClassicEditor
    .create(document.querySelector('#editor'), {
        licenseKey: 'GPL',
        plugins: [
            Essentials,
            Paragraph,
            Bold,
            Italic,
            ScientificCalculatorKeyboard
        ],
        toolbar: [
            'bold',
            'italic',
            '|',
            'scientificCalculatorKeyboard',
            '|',
            'undo',
            'redo'
        ]
    })
    .then(editor => {
        console.log('Editor initialized', editor);
        window.editor = editor;
    })
    .catch(error => {
        console.error('Editor initialization error:', error);
    });

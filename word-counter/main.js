const textarea = document.getElementById('text-input');
const button = document.getElementById('count-btn');
const result = document.getElementById('result');

button.addEventListener('click', function(){
    const text = textarea.value;
    const words = text.trim().split(/\s+/).filter(word => word !== '');
    const wordCount = words.length;

    const sentences = text.split(/[.!?]+/).filter(sentence => sentence.trim() !== '');
    const sentenceCount = sentences.length;

    const paragraphs = text.split(/\n+/).filter(paragraph => paragraph.trim() !== '');
    const paragraphCount = paragraphs.length;

    result.innerHTML =`word: ${wordCount} <br> sentence: ${sentenceCount} <br> paragraph: ${paragraphCount}`; 
});

// textarea.addEventListener('input', function(){
//     const text = textarea.value;
//     const words = text.trim().split(/\s+/).filter(word => word !== '');
//     const wordCount = words.length;

//     const sentences = text.split(/[.!?]+/).filter(sentence => sentence.trim() !== '');
//     const sentenceCount = sentences.length;
//     const paragraphs = text.split(/\n+/).filter(paragraph => paragraph.trim() !== '');
//     const paragraphCount = paragraphs.length;
//     result.innerHTML =`word: ${wordCount} <br> sentence: ${sentenceCount} <br> paragraph: ${paragraphCount}`;
// });
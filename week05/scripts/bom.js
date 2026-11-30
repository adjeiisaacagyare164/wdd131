const input = document.querySelector('#favchap');
const button = document.querySelector('#addChapter');
const list = document.querySelector('#chapterList');

let chapters =
    JSON.parse(
        localStorage.getItem('chapters')
    ) || [];

displayList(chapters);

button.addEventListener('click', () => {

    if (input.value.trim() !== '') {

        const chapter = input.value.trim();

        chapters.push(chapter);

        localStorage.setItem(
            'chapters',
            JSON.stringify(chapters)
        );

        addChapter(chapter);

        input.value = '';

        input.focus();
    }

});

function addChapter(chapter) {

    const li = document.createElement('li');

    const deleteButton =
        document.createElement('button');

    li.textContent = chapter;

    deleteButton.textContent = '❌';

    deleteButton.classList.add('delete');

    li.append(deleteButton);

    list.append(li);

    deleteButton.addEventListener(
        'click',
        () => {

            list.removeChild(li);

            chapters =
                chapters.filter(
                    item =>
                        item !== chapter
                );

            localStorage.setItem(
                'chapters',
                JSON.stringify(chapters)
            );
        }
    );
}

function displayList(chapters) {

    chapters.forEach(
        chapter =>
            addChapter(chapter)
    );
}
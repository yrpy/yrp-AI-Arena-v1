/* set fixed height to the document */
function mainContentHeight(header, statusBar, mainContent){
    const domHeight = window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight
    console.log(domHeight)
    var elem = document.querySelector(mainContent);
    var elemHeight = domHeight - (header + statusBar)
    elem.style.height = elemHeight
}

// First, select the element you want to modify
const element = document.getElementById('mySection');
// or use document.querySelector('.my-selector');

const changeClass = () => {
    element.classList[0] === 'dark-section' ? element.classList.replace('dark-section', 'light-section') : element.classList.replace('light-section', 'dark-section')
}


const createTab = (id, contentId, maxHeight) => {
    // Get the list element by its ID
    const myList = document.getElementById(id);

    // Add a click event listener to the entire list
    myList.addEventListener('click', function(event) {
        // Check if the clicked element is a list item (li)
        if (event.target.tagName === 'LI') {
            // Find the currently highlighted item within the list and remove the class
            const currentHighlight = myList.querySelector('.active');
            if (currentHighlight) {
                currentHighlight.classList.remove('active');
            }
            
            // Add the highlight class to the clicked item
            event.target.classList.add('active');
            
            // Get all <li> elements as a collection
            const items = myList.querySelectorAll('li'); console.log('items: ', items)
            // Find the index of the clicked element within the collection
            const index = Array.prototype.indexOf.call(items, event.target); console.log('index: ', index)
            // alert('You clicked item number ' + (index + 1))
            
            // 1. Get the collection of elements and convert it to an array
            const allContents = document.getElementById(contentId).querySelectorAll('li');
            allContents.forEach( item => item.classList.remove('active'))
            // allContents.forEach( item => item.style.maxHeight = '400px')
            allContents[index].style.maxHeight = maxHeight
            allContents[index].classList.add('active')

        }
    });
}

/* open() */
const showIt = id =>  document.getElementById(id).style.display = 'block'
const closeIt = id =>  document.getElementById(id).style.display = 'none'


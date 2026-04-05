// TASK 1: EXPENSE CALCULATOR

let expenses = [];


const expenseInput = document.getElementById('expenseInput');
const addExpenseBtn = document.getElementById('addExpenseBtn');
const expenseListDiv = document.getElementById('expenseList');
const totalDisplay = document.getElementById('totalDisplay');


function calculateTotal() {
    if (expenses.length === 0) return 0;
    

    const total = expenses.reduce((accumulator, currentValue) => {
        return accumulator + currentValue;
    }, 0);
    
    return total;
}


function updateExpenseUI() {
  
    expenseListDiv.innerHTML = '';
    
    if (expenses.length === 0) {
        expenseListDiv.innerHTML = '<div class="empty-message">No expenses added yet</div>';
    } else {

        expenses.forEach((amount, index) => {
            const expenseItem = document.createElement('div');
            expenseItem.className = 'expense-item';
            expenseItem.innerHTML = `
                <span>Expense #${index + 1}</span>
                <strong>${amount.toFixed(2)}</strong>
            `;
            expenseListDiv.appendChild(expenseItem);
        });
    }
    
   
    const total = calculateTotal();
    totalDisplay.textContent = `Total: ${total.toFixed(2)} ৳`;
}


function addExpense() {
    const inputValue = expenseInput.value.trim();
    

    if (inputValue === "") {
        alert("Warning: Please enter an amount!");
        expenseInput.focus();
        return;
    }
    

    const amount = Number(inputValue);
    if (isNaN(amount)) {
        alert("Warning: Please enter a valid number! (Text is not allowed)");
        expenseInput.value = "";
        expenseInput.focus();
        return;
    }
    

    if (amount <= 0) {
        alert("Warning: Amount must be greater than zero!");
        expenseInput.value = "";
        expenseInput.focus();
        return;
    }
    

    expenses.push(amount);
    updateExpenseUI();
    

    expenseInput.value = "";
    expenseInput.focus();
}


addExpenseBtn.addEventListener('click', addExpense);


expenseInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addExpense();
    }
});



// TASK 2: BOOK LIST APP



let books = [];


const bookNameInput = document.getElementById('bookName');
const authorNameInput = document.getElementById('authorName');
const addBookBtn = document.getElementById('addBookBtn');
const bookTableBody = document.getElementById('bookTableBody');


function saveToLocalStorage() {
    localStorage.setItem('books', JSON.stringify(books));
}


function loadFromLocalStorage() {
    const savedBooks = localStorage.getItem('books');
    if (savedBooks) {
        books = JSON.parse(savedBooks);
    } else {
        books = [];
    }
}


function renderBookTable() {
   
    bookTableBody.innerHTML = '';
    
    if (books.length === 0) {
        const emptyRow = document.createElement('tr');
        emptyRow.innerHTML = '<td colspan="4" class="empty-message">📭 No books added yet</td>';
        bookTableBody.appendChild(emptyRow);
        return;
    }
    
    
    books.forEach((book, index) => {
        
        const row = document.createElement('tr');
        
        
        const serialCell = document.createElement('td');
        serialCell.textContent = index + 1;
        row.appendChild(serialCell);
        
        
        const bookCell = document.createElement('td');
        bookCell.textContent = book.name;
        row.appendChild(bookCell);
        
        
        const authorCell = document.createElement('td');
        authorCell.textContent = book.author;
        row.appendChild(authorCell);
        
        
        const actionCell = document.createElement('td');
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = '🗑️ Delete';
        deleteBtn.className = 'delete-btn';
        actionCell.appendChild(deleteBtn);
        row.appendChild(actionCell);
        
        
        bookTableBody.appendChild(row);
    });
}


function addBook() {
    const bookName = bookNameInput.value.trim();
    const authorName = authorNameInput.value.trim();
    

    if (bookName === "") {
        alert("⚠️ Warning: Please enter the book name!");
        bookNameInput.focus();
        return;
    }
    
    if (authorName === "") {
        alert("⚠️ Warning: Please enter the author name!");
        authorNameInput.focus();
        return;
    }
    

    books.push({
        name: bookName,
        author: authorName
    });
    
    
    saveToLocalStorage();
    
   
    renderBookTable();
    

    bookNameInput.value = "";
    authorNameInput.value = "";
    bookNameInput.focus();
}


bookTableBody.addEventListener('click', (event) => {
  
    if (event.target.classList.contains('delete-btn')) {
    
        const row = event.target.closest('tr');
        
     
        const cells = row.querySelectorAll('td');
        if (cells.length >= 3) {
            const bookName = cells[1].textContent;
            const authorName = cells[2].textContent;
            
         
            const bookIndex = books.findIndex(book => book.name === bookName && book.author === authorName);
            if (bookIndex !== -1) {
                books.splice(bookIndex, 1);
                
                saveToLocalStorage();
               
                renderBookTable();
            }
        }
    }
});


addBookBtn.addEventListener('click', addBook);


bookNameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addBook();
    }
});

authorNameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addBook();
    }
});


loadFromLocalStorage();
renderBookTable();


updateExpenseUI();


console.log('JavaScript loaded successfully!');
console.log('Task 1: Expense Calculator using reduce()');
console.log('Task 2: Book List with createElement, Event Bubbling & localStorage');
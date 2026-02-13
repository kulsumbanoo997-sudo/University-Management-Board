// Data Storage using LocalStorage
let students = JSON.parse(localStorage.getItem('students')) || [];
let staff = JSON.parse(localStorage.getItem('staff')) || [];
let subjects = JSON.parse(localStorage.getItem('subjects')) || [];
let documents = JSON.parse(localStorage.getItem('documents')) || [];
let transfers = JSON.parse(localStorage.getItem('transfers')) || [];

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    displayStudents();
    displayStaff();
    displaySubjects();
    displayDocuments();
    displayTransfers();
    
    // Add form submit listeners
    document.getElementById('studentForm').addEventListener('submit', addStudent);
    document.getElementById('staffForm').addEventListener('submit', addStaff);
    document.getElementById('subjectForm').addEventListener('submit', addSubject);
    document.getElementById('documentForm').addEventListener('submit', addDocument);
    document.getElementById('transferForm').addEventListener('submit', addTransfer);
});

// Tab Navigation
function showTab(tabName) {
    // Hide all tabs
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => tab.classList.remove('active'));
    
    // Remove active class from all buttons
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    
    // Show selected tab
    document.getElementById(tabName).classList.add('active');
    
    // Add active class to clicked button
    event.target.classList.add('active');
}

// ==================== STUDENTS FUNCTIONS ====================

function addStudent(e) {
    e.preventDefault();
    
    const student = {
        id: Date.now(),
        name: document.getElementById('studentName').value,
        roll: document.getElementById('studentRoll').value,
        class: document.getElementById('studentClass').value,
        email: document.getElementById('studentEmail').value,
        phone: document.getElementById('studentPhone').value
    };
    
    students.push(student);
    localStorage.setItem('students', JSON.stringify(students));
    
    document.getElementById('studentForm').reset();
    displayStudents();
    alert('Student added successfully!');
}

function displayStudents() {
    const tbody = document.getElementById('studentsBody');
    tbody.innerHTML = '';
    
    if (students.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="empty-state">No students added yet</td></tr>';
        return;
    }
    
    students.forEach(student => {
        const row = `
            <tr>
                <td>${student.name}</td>
                <td>${student.roll}</td>
                <td>${student.class}</td>
                <td>${student.email}</td>
                <td>${student.phone}</td>
                <td>
                    <button class="btn-edit" onclick="editStudent(${student.id})">Edit</button>
                    <button class="btn-delete" onclick="deleteStudent(${student.id})">Delete</button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

function editStudent(id) {
    const student = students.find(s => s.id === id);
    if (!student) return;
    
    document.getElementById('studentName').value = student.name;
    document.getElementById('studentRoll').value = student.roll;
    document.getElementById('studentClass').value = student.class;
    document.getElementById('studentEmail').value = student.email;
    document.getElementById('studentPhone').value = student.phone;
    
    deleteStudent(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function deleteStudent(id) {
    if (confirm('Are you sure you want to delete this student?')) {
        students = students.filter(s => s.id !== id);
        localStorage.setItem('students', JSON.stringify(students));
        displayStudents();
    }
}

function searchStudents() {
    const searchTerm = document.getElementById('studentSearch').value.toLowerCase();
    const tbody = document.getElementById('studentsBody');
    tbody.innerHTML = '';
    
    const filtered = students.filter(student => 
        student.name.toLowerCase().includes(searchTerm) ||
        student.roll.toLowerCase().includes(searchTerm) ||
        student.class.toLowerCase().includes(searchTerm)
    );
    
    if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="empty-state">No students found</td></tr>';
        return;
    }
    
    filtered.forEach(student => {
        const row = `
            <tr>
                <td>${student.name}</td>
                <td>${student.roll}</td>
                <td>${student.class}</td>
                <td>${student.email}</td>
                <td>${student.phone}</td>
                <td>
                    <button class="btn-edit" onclick="editStudent(${student.id})">Edit</button>
                    <button class="btn-delete" onclick="deleteStudent(${student.id})">Delete</button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

// ==================== STAFF FUNCTIONS ====================

function addStaff(e) {
    e.preventDefault();
    
    const staffMember = {
        id: Date.now(),
        name: document.getElementById('staffName').value,
        staffId: document.getElementById('staffId').value,
        department: document.getElementById('staffDept').value,
        designation: document.getElementById('staffDesignation').value,
        email: document.getElementById('staffEmail').value,
        phone: document.getElementById('staffPhone').value
    };
    
    staff.push(staffMember);
    localStorage.setItem('staff', JSON.stringify(staff));
    
    document.getElementById('staffForm').reset();
    displayStaff();
    alert('Staff added successfully!');
}

function displayStaff() {
    const tbody = document.getElementById('staffBody');
    tbody.innerHTML = '';
    
    if (staff.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="empty-state">No staff added yet</td></tr>';
        return;
    }
    
    staff.forEach(member => {
        const row = `
            <tr>
                <td>${member.name}</td>
                <td>${member.staffId}</td>
                <td>${member.department}</td>
                <td>${member.designation}</td>
                <td>${member.email}</td>
                <td>${member.phone}</td>
                <td>
                    <button class="btn-edit" onclick="editStaff(${member.id})">Edit</button>
                    <button class="btn-delete" onclick="deleteStaff(${member.id})">Delete</button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

function editStaff(id) {
    const member = staff.find(s => s.id === id);
    if (!member) return;
    
    document.getElementById('staffName').value = member.name;
    document.getElementById('staffId').value = member.staffId;
    document.getElementById('staffDept').value = member.department;
    document.getElementById('staffDesignation').value = member.designation;
    document.getElementById('staffEmail').value = member.email;
    document.getElementById('staffPhone').value = member.phone;
    
    deleteStaff(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function deleteStaff(id) {
    if (confirm('Are you sure you want to delete this staff member?')) {
        staff = staff.filter(s => s.id !== id);
        localStorage.setItem('staff', JSON.stringify(staff));
        displayStaff();
    }
}

function searchStaff() {
    const searchTerm = document.getElementById('staffSearch').value.toLowerCase();
    const tbody = document.getElementById('staffBody');
    tbody.innerHTML = '';
    
    const filtered = staff.filter(member => 
        member.name.toLowerCase().includes(searchTerm) ||
        member.staffId.toLowerCase().includes(searchTerm) ||
        member.department.toLowerCase().includes(searchTerm)
    );
    
    if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="empty-state">No staff found</td></tr>';
        return;
    }
    
    filtered.forEach(member => {
        const row = `
            <tr>
                <td>${member.name}</td>
                <td>${member.staffId}</td>
                <td>${member.department}</td>
                <td>${member.designation}</td>
                <td>${member.email}</td>
                <td>${member.phone}</td>
                <td>
                    <button class="btn-edit" onclick="editStaff(${member.id})">Edit</button>
                    <button class="btn-delete" onclick="deleteStaff(${member.id})">Delete</button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

// ==================== SUBJECTS FUNCTIONS ====================

function addSubject(e) {
    e.preventDefault();
    
    const subject = {
        id: Date.now(),
        code: document.getElementById('subjectCode').value,
        name: document.getElementById('subjectName').value,
        teacher: document.getElementById('subjectTeacher').value,
        class: document.getElementById('subjectClass').value,
        credits: document.getElementById('subjectCredits').value
    };
    
    subjects.push(subject);
    localStorage.setItem('subjects', JSON.stringify(subjects));
    
    document.getElementById('subjectForm').reset();
    displaySubjects();
    alert('Subject added successfully!');
}

function displaySubjects() {
    const tbody = document.getElementById('subjectsBody');
    tbody.innerHTML = '';
    
    if (subjects.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="empty-state">No subjects added yet</td></tr>';
        return;
    }
    
    subjects.forEach(subject => {
        const row = `
            <tr>
                <td>${subject.code}</td>
                <td>${subject.name}</td>
                <td>${subject.teacher}</td>
                <td>${subject.class}</td>
                <td>${subject.credits}</td>
                <td>
                    <button class="btn-edit" onclick="editSubject(${subject.id})">Edit</button>
                    <button class="btn-delete" onclick="deleteSubject(${subject.id})">Delete</button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

function editSubject(id) {
    const subject = subjects.find(s => s.id === id);
    if (!subject) return;
    
    document.getElementById('subjectCode').value = subject.code;
    document.getElementById('subjectName').value = subject.name;
    document.getElementById('subjectTeacher').value = subject.teacher;
    document.getElementById('subjectClass').value = subject.class;
    document.getElementById('subjectCredits').value = subject.credits;
    
    deleteSubject(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function deleteSubject(id) {
    if (confirm('Are you sure you want to delete this subject?')) {
        subjects = subjects.filter(s => s.id !== id);
        localStorage.setItem('subjects', JSON.stringify(subjects));
        displaySubjects();
    }
}

function searchSubjects() {
    const searchTerm = document.getElementById('subjectSearch').value.toLowerCase();
    const tbody = document.getElementById('subjectsBody');
    tbody.innerHTML = '';
    
    const filtered = subjects.filter(subject => 
        subject.code.toLowerCase().includes(searchTerm) ||
        subject.name.toLowerCase().includes(searchTerm) ||
        subject.teacher.toLowerCase().includes(searchTerm)
    );
    
    if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="empty-state">No subjects found</td></tr>';
        return;
    }
    
    filtered.forEach(subject => {
        const row = `
            <tr>
                <td>${subject.code}</td>
                <td>${subject.name}</td>
                <td>${subject.teacher}</td>
                <td>${subject.class}</td>
                <td>${subject.credits}</td>
                <td>
                    <button class="btn-edit" onclick="editSubject(${subject.id})">Edit</button>
                    <button class="btn-delete" onclick="deleteSubject(${subject.id})">Delete</button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

// ==================== DOCUMENTS FUNCTIONS ====================

function addDocument(e) {
    e.preventDefault();
    
    const document = {
        id: Date.now(),
        title: document.getElementById('docTitle').value,
        type: document.getElementById('docType').value,
        person: document.getElementById('docStudent').value,
        date: document.getElementById('docDate').value,
        description: document.getElementById('docDescription').value
    };
    
    documents.push(document);
    localStorage.setItem('documents', JSON.stringify(documents));
    
    document.getElementById('documentForm').reset();
    displayDocuments();
    alert('Document added successfully!');
}

function displayDocuments() {
    const tbody = document.getElementById('documentsBody');
    tbody.innerHTML = '';
    
    if (documents.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="empty-state">No documents added yet</td></tr>';
        return;
    }
    
    documents.forEach(doc => {
        const row = `
            <tr>
                <td>${doc.title}</td>
                <td>${doc.type}</td>
                <td>${doc.person}</td>
                <td>${doc.date}</td>
                <td>${doc.description}</td>
                <td>
                    <button class="btn-edit" onclick="editDocument(${doc.id})">Edit</button>
                    <button class="btn-delete" onclick="deleteDocument(${doc.id})">Delete</button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

function editDocument(id) {
    const doc = documents.find(d => d.id === id);
    if (!doc) return;
    
    document.getElementById('docTitle').value = doc.title;
    document.getElementById('docType').value = doc.type;
    document.getElementById('docStudent').value = doc.person;
    document.getElementById('docDate').value = doc.date;
    document.getElementById('docDescription').value = doc.description;
    
    deleteDocument(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function deleteDocument(id) {
    if (confirm('Are you sure you want to delete this document?')) {
        documents = documents.filter(d => d.id !== id);
        localStorage.setItem('documents', JSON.stringify(documents));
        displayDocuments();
    }
}

function searchDocuments() {
    const searchTerm = document.getElementById('documentSearch').value.toLowerCase();
    const tbody = document.getElementById('documentsBody');
    tbody.innerHTML = '';
    
    const filtered = documents.filter(doc => 
        doc.title.toLowerCase().includes(searchTerm) ||
        doc.type.toLowerCase().includes(searchTerm) ||
        doc.person.toLowerCase().includes(searchTerm)
    );
    
    if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="empty-state">No documents found</td></tr>';
        return;
    }
    
    filtered.forEach(doc => {
        const row = `
            <tr>
                <td>${doc.title}</td>
                <td>${doc.type}</td>
                <td>${doc.person}</td>
                <td>${doc.date}</td>
                <td>${doc.description}</td>
                <td>
                    <button class="btn-edit" onclick="editDocument(${doc.id})">Edit</button>
                    <button class="btn-delete" onclick="deleteDocument(${doc.id})">Delete</button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

// ==================== TRANSFERS FUNCTIONS ====================

function addTransfer(e) {
    e.preventDefault();
    
    const transfer = {
        id: Date.now(),
        student: document.getElementById('transferStudent').value,
        from: document.getElementById('transferFrom').value,
        to: document.getElementById('transferTo').value,
        date: document.getElementById('transferDate').value,
        reason: document.getElementById('transferReason').value,
        status: document.getElementById('transferStatus').value
    };
    
    transfers.push(transfer);
    localStorage.setItem('transfers', JSON.stringify(transfers));
    
    document.getElementById('transferForm').reset();
    displayTransfers();
    alert('Transfer added successfully!');
}

function displayTransfers() {
    const tbody = document.getElementById('transfersBody');
    tbody.innerHTML = '';
    
    if (transfers.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="empty-state">No transfers added yet</td></tr>';
        return;
    }
    
    transfers.forEach(transfer => {
        let statusClass = '';
        if (transfer.status === 'Pending') statusClass = 'status-pending';
        else if (transfer.status === 'Approved') statusClass = 'status-approved';
        else if (transfer.status === 'Rejected') statusClass = 'status-rejected';
        
        const row = `
            <tr>
                <td>${transfer.student}</td>
                <td>${transfer.from}</td>
                <td>${transfer.to}</td>
                <td>${transfer.date}</td>
                <td>${transfer.reason}</td>
                <td><span class="status-badge ${statusClass}">${transfer.status}</span></td>
                <td>
                    <button class="btn-edit" onclick="editTransfer(${transfer.id})">Edit</button>
                    <button class="btn-delete" onclick="deleteTransfer(${transfer.id})">Delete</button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

function editTransfer(id) {
    const transfer = transfers.find(t => t.id === id);
    if (!transfer) return;
    
    document.getElementById('transferStudent').value = transfer.student;
    document.getElementById('transferFrom').value = transfer.from;
    document.getElementById('transferTo').value = transfer.to;
    document.getElementById('transferDate').value = transfer.date;
    document.getElementById('transferReason').value = transfer.reason;
    document.getElementById('transferStatus').value = transfer.status;
    
    deleteTransfer(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function deleteTransfer(id) {
    if (confirm('Are you sure you want to delete this transfer?')) {
        transfers = transfers.filter(t => t.id !== id);
        localStorage.setItem('transfers', JSON.stringify(transfers));
        displayTransfers();
    }
}

function searchTransfers() {
    const searchTerm = document.getElementById('transferSearch').value.toLowerCase();
    const tbody = document.getElementById('transfersBody');
    tbody.innerHTML = '';
    
    const filtered = transfers.filter(transfer => 
        transfer.student.toLowerCase().includes(searchTerm) ||
        transfer.from.toLowerCase().includes(searchTerm) ||
        transfer.to.toLowerCase().includes(searchTerm)
    );
    
    if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="empty-state">No transfers found</td></tr>';
        return;
    }
    
    filtered.forEach(transfer => {
        let statusClass = '';
        if (transfer.status === 'Pending') statusClass = 'status-pending';
        else if (transfer.status === 'Approved') statusClass = 'status-approved';
        else if (transfer.status === 'Rejected') statusClass = 'status-rejected';
        
        const row = `
            <tr>
                <td>${transfer.student}</td>
                <td>${transfer.from}</td>
                <td>${transfer.to}</td>
                <td>${transfer.date}</td>
                <td>${transfer.reason}</td>
                <td><span class="status-badge ${statusClass}">${transfer.status}</span></td>
                <td>
                    <button class="btn-edit" onclick="editTransfer(${transfer.id})">Edit</button>
                    <button class="btn-delete" onclick="deleteTransfer(${transfer.id})">Delete</button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}
// กำหนด Interface สำหรับ Employee
interface Employee {
    id: number;
    name: string;
    position: string;
    salary: number;
}

// สร้างอาเรย์พนักงาน
let employees: Employee[] = [
    { id: 1, name: 'John Doe', position: 'Manager', salary: 50000 },
    { id: 2, name: 'Jane Smith', position: 'Developer', salary: 45000 },
    { id: 3, name: 'Robert Brown', position: 'Designer', salary: 40000 }
];

// ฟังก์ชันค้นหาพนักงานตามชื่อ
function findEmployeeByName(name: string): Employee | undefined {
    return employees.find(employee => employee.name === name);
}

// แสดงผลข้อมูลพนักงานทั้งหมด
function displayEmployees(): void {
    employees.forEach(employee => {
        console.log(`ID: ${employee.id}, Name: ${employee.name}, Position: ${employee.position}, Salary: ${employee.salary}`);
    });
}

// แสดงผลการค้นหาพนักงาน
function displaySearchResult(name: string): void {
    const employee = findEmployeeByName(name);
    if (employee) {
        console.log(`Found: ID: ${employee.id}, Name: ${employee.name}, Position: ${employee.position}, Salary: ${employee.salary}`);
    } else {
        console.log(`Employee with name "${name}" not found.`);
    }
}

// แสดงข้อมูลพนักงานทั้งหมด
displayEmployees();

// การค้นหาพนักงานตามชื่อ
displaySearchResult('Jane Smith');  // ค้นหาพนักงานที่ชื่อว่า "Jane Smith"
displaySearchResult('Alice Johnson');  // ค้นหาพนักงานที่ชื่อว่า "Alice Johnson" (จะไม่เจอ)

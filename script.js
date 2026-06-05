console.log("Student Result Generation Started...");

// Step 1
function checkStudentRecord() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Checking Student Record...");
            resolve();
        }, 2000);
    });
}

// Step 2
function calculateMarks() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Calculating Marks...");
            resolve();
        }, 2000);
    });
}

// Step 3
function generateResult() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Generating Result...");
            resolve();
        }, 2000);
    });
}

// Step 4
function resultGeneratedSuccessfully() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Result Generated Successfully!\n");

            console.log("Student Name: Sanghamitra");
            console.log("Total Marks: 450");
            console.log("Percentage: 90%");
            console.log("Grade: A");

            resolve();
        }, 2000);
    });
}

// Async/Await
async function studentResultPortal() {
    await checkStudentRecord();
    await calculateMarks();
    await generateResult();
    await resultGeneratedSuccessfully();
}

studentResultPortal();
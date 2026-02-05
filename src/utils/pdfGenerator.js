import { jsPDF } from 'jspdf';

export function generatePDF(answers, questions) {
    const doc = new jsPDF();
    let yPos = 20;
    const pageHeight = doc.internal.pageSize.height;

    // Title
    doc.setFontSize(22);
    doc.setTextColor(40, 40, 40);
    doc.text("Parenting Plan Draft", 20, yPos);
    yPos += 15;

    doc.setFontSize(12);
    doc.setTextColor(100, 100, 100);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 20, yPos);
    yPos += 20;

    // Content
    questions.forEach((q, index) => {
        const answer = answers[q.id];
        if (answer) {
            // Check for page break
            if (yPos > pageHeight - 30) {
                doc.addPage();
                yPos = 20;
            }

            // Question Category
            doc.setFontSize(10);
            doc.setTextColor(100, 100, 200); // Brand colorish
            doc.text(q.category || 'General', 20, yPos);
            yPos += 6;

            // Question
            doc.setFontSize(14);
            doc.setTextColor(0, 0, 0);
            const splitQuestion = doc.splitTextToSize(`${index + 1}. ${q.text}`, 170);
            doc.text(splitQuestion, 20, yPos);
            yPos += (splitQuestion.length * 7);

            // Answer
            doc.setFontSize(12);
            doc.setTextColor(50, 50, 50);

            // Format answer (handle objects later if needed)
            let answerText = answer.toString();
            // If choice, find label? (Assuming passed questions have options)
            if (q.options) {
                const option = q.options.find(o => o.value === answer);
                if (option) answerText = option.label;
            }

            const splitAnswer = doc.splitTextToSize(`Answer: ${answerText}`, 160);
            doc.text(splitAnswer, 25, yPos);
            yPos += (splitAnswer.length * 7) + 10;
        }
    });

    doc.save('parenting-plan.pdf');
}

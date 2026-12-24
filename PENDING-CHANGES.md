# Changes in beta waiting for the live beta

Beta stays numbered **b-1.0**. Add these to the top of the 1.0 entry in news.js at the next live push.

- 📋 **Job sheet:** tap any customer in New clients or Jobs (new, due today, upcoming, emergency) to see an info sheet with three sections: customer & property, job description (problems reported, where they are, what you have to treat them, and the work to do), and potential sales areas (every service the property can take, what it pays, and the license it needs). `src/ui/jobsheet.js`
- 👥 Client pages use the same three sections, with the Offer buttons in potential sales areas.
- New recurring clients now say what they're calling about before you accept, and the first visit matches it.

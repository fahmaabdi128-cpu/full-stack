// Step 1: Main function to set app name
function createNotifier(appName) {

    // Step 2: Return function to set template
    return function setTemplate(template) {

        // Step 3: Return function to send message
        return function send(userName) {

            // Step 4: Replace placeholder {user} with actual name
            const message = template.replace("{user}", userName);

            // Step 5: Return final message including app name
            return `[${appName}] ${message}`;
        }
    }
}

// Step 6: Usage examples
const notifier = createNotifier("TaskMaster");             // app name
const urgentTemplate = notifier("Reminder: {user}, your task is due!");  // template

console.log(urgentTemplate("Gabriella"));   // Output: [TaskMaster] Reminder: Gabriella, your task is due!

// Another example
const msg = createNotifier("StudyApp")("Hello {user}");   // app + template
console.log(msg("Fahma"));  // Output: [StudyApp] Hello Fahma

// Another example
const alertMsg = createNotifier("AlertApp")("Hey {user}, something happened!");
console.log(alertMsg("Ali"));  // Output: [AlertApp] Hey Ali, something happened!

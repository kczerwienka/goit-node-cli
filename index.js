import { program } from "commander";
import * as contacts from "./contacts.js";
const { listContacts, getContactById, removeContact, addContact } = contacts; 


program
  .option("-a, --action <type>", "choose action")
  .option("-i, --id <type>", "user id")
  .option("-n, --name <type>", "user name")
  .option("-e, --email <type>", "user email")
  .option("-p, --phone <type>", "user phone");

program.parse();

const options = program.opts();

// TODO: рефакторити
async function invokeAction({ action, id, name, email, phone }) {
  switch (action) {
    case "list":
      listContacts().then(contacts => console.log(contacts));
      break;

    case "get":
      getContactById(id).then(contact => console.log(contact));
      break;

    case "add":
      addContact(name, email, phone).then(newContact => console.log(newContact));
      break;

    case "remove":
      removeContact(id).then(removed => console.log(removed));
      break;

    default:
      console.warn("\x1B[31m Unknown action type!");
  }
}

invokeAction(options);

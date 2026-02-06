//Javascript Code

const userRole = "editor";

switch (userRole) {
    case "admin":
        console.log("Full Access Granted. ");
        break;

    case "editor":
        console.log("Can write and edit content. ");
        break;

    case "viewer":
        console.log("Can only view content.");
        break;

    default:
        console.log("Unknown role. Limited access");        

}
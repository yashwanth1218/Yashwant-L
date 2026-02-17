
// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-analytics.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-firestore.js";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyB8bAgi596qIcPk3eNaAH4ezTbYPe--iIY",
    authDomain: "portfolio-34fc6.firebaseapp.com",
    projectId: "portfolio-34fc6",
    storageBucket: "portfolio-34fc6.firebasestorage.app",
    messagingSenderId: "488428055938",
    appId: "1:488428055938:web:50544fb9cf1b948ab9739b",
    measurementId: "G-BYT5N2SV3X"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

// Contact Form Logic
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        const submitBtn = contactForm.querySelector('button');

        // Simple validation
        if (!name || !email || !message) {
            alert('Please fill in all fields.');
            return;
        }

        try {
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            // Add a new document with a generated id.
            const docRef = await addDoc(collection(db, "messages"), {
                name: name,
                email: email,
                message: message,
                timestamp: new Date()
            });

            console.log("Document written with ID: ", docRef.id);
            alert('Message sent successfully!');
            contactForm.reset();
        } catch (e) {
            console.error("Error adding document: ", e);
            alert('Error sending message. Please try again.\n\nDetails: ' + e.message);
        } finally {
            submitBtn.textContent = 'Send Message';
            submitBtn.disabled = false;
        }
    });
}

import { Mail, Send } from "lucide-react";
import { useState } from "react";
import "./Newsletter.css";

function Newsletter(){
    const [email, setEmail] = useState("");

    function handleSubmit(e){
        e.preventDefault();

        if (!email.trim()) {
            return;
        }

        alert("Thank you for subscribing!");
        setEmail("");
    }
    return (
        <section className="newsletter">
            <div className="container">
                <div className="newsletter-content">

                    <div className="newsletter-icon">
                        <Mail size={28}/>
                    </div>

                    <h2>Get the Latest Job Updates</h2>

                    <p>Subscribe to our newsletter and never miss an opportunity.</p>

                    <form className="newsletter-form"
                     onSubmit={handleSubmit}>

                        <input 
                        type="email"
                        placeholder="Enter your email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required />

                        <button type="submit">Subscribe <Send size={16}/></button>
                     </form>

                     <span className="newsletter-note">
                        No spam. Unsubscribe anytime.
                     </span>
                </div>
            </div>
        </section>
    )
}
export default Newsletter;
import React from 'react';
import './EventPlanner.css'; // Import CSS file for styling

const EventPlanner = () => {
    return (
        <div className="event-planner-container">
            <header>
                <h1>Welcome to Event Planner</h1>
            </header>
            <section className="description">
                <p>
                    Plan and organize your events effortlessly with Event Planner. 
                    From birthday to corporate meeting, we've got you covered.
                </p>
                <button className="get-started-button">Get Started</button>
                </section>
            <section className="events_categories">
                <ul>
                    <h2>Social Event:</h2>
                    <li>Birthday Party</li>
                    <li>Anniversary Celebration</li>
                    <li>Wedding Reception</li>
                    <li>Baby Showers</li>
                    <li>Graduation Parties</li>
                    <li>Family Reunions</li>
                </ul>
                <ul>
                    <h2>Entertainment Events:</h2>
                    <li>Concerts</li>
                    <li>Music Festival</li>
                    <li>Film Screenings</li>
                    <li>Comedy Shows</li>
                    <li>Art Exhibitions</li>
                    <li>Cultural Events</li>
                </ul>
                <ul>
                    <h2>Community Events:</h2>
                    <li>Fundraising Event</li>
                    <li>Charity Galas</li>
                    <li>Volunteer Drivers</li>
                    <li>Neighborhood Block Parties</li>
                    <li>Community Festival</li>
                    <li>Cultural Celebrations</li>
                </ul>
            </section>
            <section className="features">
                <h1>Features</h1>
                <ul>
                    <li>Easy event creation and management</li>
                    <li>Customizable event tamplates</li>
                    <li>Guest list management</li>
                    <li>Real-time collaboration</li>
                    <li>Remider and notifications</li>
                </ul>
            </section>
            <section className="testimonials">
                <h2>Testimonials</h2>
                <div className="testimonial">
                    <p>"Event Planner made organizing my wedding a breeze. Highly recommend!"</p>
                    <p className="author">- Emily Johnson</p>
                </div>
                <div className="testimonial">
                    <p>"I used Event Planner for all my corporate events. It saves me so much time and effort!"</p>
                    <p className="author">- John Smith</p>
                </div>
            </section>
            <section className="contact">
            <h2>Contact Us</h2>
            <form>
                <input type="text" placeholder="Your Name" />
                <input type="email" placeholder="Your Email" />
                <textarea placeholder="Your Message"></textarea>
                <button className="submit-button">Send</button>
            </form>
            </section>
        </div>
    );
};

export default EventPlanner;
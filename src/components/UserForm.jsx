import { useState } from "react";

function UserForm(props) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    async function handleSubmit(event) {
        event.preventDefault();

        const userData = {
            name: name.trim(),
            email: email.trim()
        };

        const success = await props.onAddUser(userData);

        if (success) {
            setName("");
            setEmail("");
        }
    }

    return (
        <section className="panel" id="users">

            <h2>Our Chefs</h2>

            <p className="section-description">
                Recipe contributors
            </p>

            <div className="user-list">

                {props.users.map(function (user) {
                    return (
                        <div
                            className="user-item"
                            key={user.id}
                        >
                            <p>{user.name}</p>
                        </div>
                    );
                })}

            </div>

            <h3>Add New Chef</h3>

            <form onSubmit={handleSubmit}>

                <label htmlFor="user-name">
                    Name
                </label>

                <input
                    id="user-name"
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={function (event) {
                        setName(event.target.value);
                    }}
                    required
                />

                <label htmlFor="user-email">
                    Email
                </label>

                <input
                    id="user-email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={function (event) {
                        setEmail(event.target.value);
                    }}
                    required
                />

                <button
                    type="submit"
                    className="primary-button"
                    disabled={props.isSaving}
                >
                    Add Chef
                </button>

            </form>

        </section>
    );
}

export default UserForm;
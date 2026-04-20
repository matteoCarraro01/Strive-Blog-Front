// import React, { useState } from "react";
// import { Button, Form, Stack, Spinner } from "react-bootstrap";

// function Login() {
//     const [formData, setFormData] = useState({
//         email: "",
//         password: "",

//     });

//     const [loading, setLoading] = useState(false);

//     const handleChange = (event) => {
//         setFormData({
//             ...formData,
//             [event.target.name]: event.target.value
//         });
//     };

//     const handleSubmit = async (event) => {



//         event.preventDefault();
//         setLoading(true);

//         try {
//             await fetch(import.meta.env.VITE_API_URL + '/auth/login', {
//                 method: "POST",
//                 body: JSON.stringify(formData)
//             });

//             //localStorage.set
//             //navigate...


//         } catch (error) {
//             console.log(error);
//         }

//         setLoading(false);
//     };
//     return (<Form onSubmit={handleSubmit}>

//         <Stack gap={3}>

//             <Form.Group>
//                 <Form.Label>Email</Form.Label>
//                 <Form.Control
//                     type="text"
//                     name="email"
//                     value={formData.email}
//                     onChange={handleChange}
//                     required
//                 />
//             </Form.Group>
//             <Form.Group>

//                 <Form.Label>Password</Form.Label>
//                 <Form.Control
//                     type="password"
//                     name="password"
//                     value={formData.password}
//                     onChange={handleChange}
//                     required
//                 />
//             </Form.Group>

//             <Button
//                 variant="danger"
//                 type="submit"
//                 className="submit-review-btn"
//                 disabled={loading}
//             >
//                 {loading ? (
//                     <>
//                         <Spinner animation="border" size="sm" className="me-2" />
//                         Sending...
//                     </>
//                 ) : (
//                     "Login"
//                 )}
//             </Button>

//         </Stack>

//     </Form>)
// }




// export default Login;

import React, { useState } from "react";
import { Button, Form, Stack, Spinner } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (event) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setLoading(true);

        try {
            const res = await fetch(import.meta.env.VITE_API_URL + '/auth/login', {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });

            const data = await res.json();

            console.log(data);


            localStorage.setItem("token", data.token);


            navigate("/");

        } catch (error) {
            console.log(error);
        }

        setLoading(false);
    };

    return (
        <div className="auth-container">
            <Form onSubmit={handleSubmit}>
                <Stack gap={3}>

                    <Form.Group>
                        <Form.Label>Email</Form.Label>
                        <Form.Control
                            type="text"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </Form.Group>

                    <Form.Group>
                        <Form.Label>Password</Form.Label>
                        <Form.Control
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </Form.Group>

                    <Button
                        variant="danger"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <Spinner animation="border" size="sm" className="me-2" />
                                Sending...
                            </>
                        ) : (
                            "Login"
                        )}
                    </Button>

                </Stack>
            </Form>
        </div>
    );
}

export default Login;
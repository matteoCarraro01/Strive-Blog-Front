import Container from "react-bootstrap/Container"
import Nav from "react-bootstrap/Nav"
import Navbar from "react-bootstrap/Navbar"
import { Form, InputGroup } from "react-bootstrap"
import { Link } from "react-router-dom"



function MyNav({ setFilteredMovies }) {
    const filterMovies = (event) => {

        const movieArray = movies.filter((movie) => movie.title.toLowerCase().includes(event.target.value.toLowerCase().trim()))
        setFilteredMovies(movieArray)

        console.log(event.target.value)

    }
    return (
        <>
            <Navbar bg="dark" variant="dark" className="shadow-lg px-3" data-bs-theme="dark">
                <Container>
                    <Navbar.Brand href="#home">EpicMovie</Navbar.Brand>
                    <Nav className="me-auto">
                        <Nav.Link as={Link} to="/">Home</Nav.Link>

                        <Nav.Link as={Link} to="/login">Login</Nav.Link>
                        <Nav.Link as={Link} to="/register">Register</Nav.Link>
                    </Nav>
                    <InputGroup className="search-group mb-1 mx-1">
                        <InputGroup.Text className="search-icon">
                            🔍
                        </InputGroup.Text>
                        <Form.Control
                            onKeyUp={filterMovies}
                            placeholder="Cerca un Film"
                            className="search-input"
                        />
                    </InputGroup>
                </Container>

            </Navbar>



        </>
    )

}


export default MyNav
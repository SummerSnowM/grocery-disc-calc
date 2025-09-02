import { Container, Form, Button, Table, Card } from 'react-bootstrap'
import { useState, useContext } from 'react'
import GroceryContext from '../GroceryContext'

export default function GroceryDiscountCalculator() {
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [membership, setMembership] = useState("None");

    const groceries = useContext(GroceryContext).groceries;
    const setGroceries = useContext(GroceryContext).setGroceries;

    function Summary({ groceries }) {
        return (
            <Table>
                <thead>
                    <tr>
                        <td>Item Name:</td>
                        <td>Original Price:</td>
                        <td>Discount:</td>
                        <td>Final Price:</td>
                    </tr>
                </thead>
                <tbody>
                    {groceries.map((item, index) => {
                        return (
                            <tr key={index}>
                                <>
                                    <td>{item.name}</td>
                                    <td>{item.price}</td>
                                    <td>{item.discount}</td>
                                    <td>{item.finalPrice}</td>
                                </>
                            </tr>
                        )
                    })}
                </tbody>
            </Table>
        )
    }

    function Prices({ groceries }) {
        // let beforeDiscount = groceries.reduce(item => beforeDiscount += item.price, 0);
        let beforeDiscount = groceries.reduce((beforeDiscount, item) => beforeDiscount += parseInt(item.price), 0);
        let totalDiscount = groceries.reduce((totalDiscount, item) => totalDiscount += item.discount, 0);
        let afterDiscount = groceries.reduce((afterDiscount, item) => afterDiscount += item.finalPrice, 0);
        return (
            <Card>
                <Card.Body>
                    <Card.Text>Total before discount: {parseInt(beforeDiscount).toFixed(2)}</Card.Text>
                    <Card.Text>Total discount amount: {parseInt(totalDiscount).toFixed(2)}</Card.Text>
                    <Card.Text>Total after discount:  {parseInt(afterDiscount).toFixed(2)}</Card.Text>
                </Card.Body>
            </Card>
        )
    }

    return (
        <Container className="mt-3">
            <h1>Grocery Discount Calculator</h1>
            <Form
                className="mt-3"
                onSubmit={(e) => {
                    e.preventDefault();
                    let discount = 0;
                    let result = 0;
                    if (membership === "Silver") {
                        discount = (price * 0.1).toFixed(2);
                        result = (price * 0.9).toFixed(2);
                    } else if (membership === "Gold") {
                        discount = (price * 0.2).toFixed(2);
                        result = (price * 0.8).toFixed(2);
                    }

                    setGroceries([
                        ...groceries,
                        { name, price, membership, discount, finalPrice: result },
                    ])
                }}>
                <Form.Group className="mt-3">
                    <Form.Label>Item Name</Form.Label>
                    <Form.Control
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        type="text"
                        placeholder="Please enter item name"
                    />
                </Form.Group>

                <Form.Group className="mt-3">
                    <Form.Label>Price</Form.Label>
                    <Form.Control
                        value={price}
                        onChange={(event) => setPrice(event.target.value)}
                        type="number"
                    />
                </Form.Group>

                <Form.Group className="mt-3">
                    <Form.Label>Membership Level</Form.Label>
                    <Form.Select value={membership} onChange={(event) => setMembership(event.target.value)}>
                        <option value="None">None</option>
                        <option value="Silver">Silver</option>
                        <option value="Gold">Gold</option>
                    </Form.Select>
                </Form.Group>

                <Button type="submit" className="mt-3">
                    Add Item
                </Button>
            </Form>

            {groceries != [] && <Summary groceries={groceries} />}
            {groceries != [] && <Prices groceries={groceries} />}
        </Container>
    )
}
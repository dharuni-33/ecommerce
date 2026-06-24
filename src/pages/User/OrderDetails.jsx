import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function OrderDetails() {

  const { orderid } = useParams();

  const [order, setOrder] = useState(null);
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetchOrder();
  }, [orderid]);

  async function fetchOrder() {
    try {

      const res = await axios.get(
        `http://127.0.0.1:5000/api/orders/${orderid}`,
        {
          withCredentials: true
        }
      );

      setOrder(res.data.order);
      setItems(res.data.items);

    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="container py-4">

      <h2 className="fw-bold mb-4">
        Order Details
      </h2>

      {order && (
        <div className="card p-4 mb-4">

          <h5>
            Order ID : {order.orderid}
          </h5>

          <p>
            <strong>Total :</strong> ₹{order.grand_total}
          </p>

          <p>
            <strong>Status :</strong> Paid
          </p>

        </div>
      )}

      <h4 className="mb-3">
        Ordered Items
      </h4>

      <div className="row">

        {items.map((item, index) => (

          <div
            className="col-md-4 mb-4"
            key={index}
          >

            <div className="card h-100">

              <img
                src={item.item_image}
                alt={item.item_name}
                style={{
                  height: "250px",
                  objectFit: "cover"
                }}
              />

              <div className="card-body">

                <h5>
                  {item.item_name}
                </h5>

                <p>
                  Price : ₹{item.item_price}
                </p>

                <p>
                  Quantity : {item.item_quantity}
                </p>

                <p>
                  Subtotal : ₹{item.subtotal}
                </p>

                <p>
                  Category : {item.item_category}
                </p>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default OrderDetails;
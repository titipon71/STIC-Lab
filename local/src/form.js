import React, { useState, useRef } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Form() {
  const [fullName, setFullName] = useState("");
  const [keycardOption, setKeycardOption] = useState("");
  const [address, setAddress] = useState("");
  const [bankOption, setBankOption] = useState("");
  const [submittedData, setSubmittedData] = useState(null);
  const fileRef = useRef(null);

  const handleSubmit = async () => {
    // Build FormData for multipart/form-data (supports file upload)
    const formData = new FormData();
    formData.append("fullName", fullName);
    formData.append("keycardOption", keycardOption);
    formData.append("address", address);
    formData.append("bankOption", bankOption);
    if (fileRef.current && fileRef.current.files[0]) {
      formData.append("transferProof", fileRef.current.files[0]);
    }

    try {
      const response = await fetch("http://localhost:5000/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      setSubmittedData(data);
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const handleReset = () => {
    setFullName("");
    setKeycardOption("");
    setAddress("");
    setBankOption("");
    setSubmittedData(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  return (
    <>
      {/* ===== FORM CARD ===== */}
      <div className="card mt-4 border-success w-50 mx-auto">
        {/* Card Header */}
        <div className="card-header bg-primary">
          <h5 className="text-warning mb-0">
            แบบฟอร์มสำหรับ <br />แจ้งการชำระค่าสมัครการเข้าใช้สปอร์ตคลับ
          </h5>
        </div>

        {/* Card Body */}
        <div className="card-body">

          {/* ชื่อ-นามสกุลผู้สมัคร */}
          <div className="mb-3">
            <label htmlFor="fullName" className="form-label">
              ชื่อ-นามสกุลผู้สมัคร :
            </label>
            <input
              type="text"
              id="fullName"
              className="form-control"
              placeholder="Name & Surname"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </div>

          {/* การรับ Keycard */}
          <div className="mb-3">
            <label htmlFor="pickupSelf" className="form-label">
              การรับ Keycard :
            </label>

            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="keycard"
                id="pickupSelf"
                value="self"
                checked={keycardOption === "self"}
                onChange={(e) => setKeycardOption(e.target.value)}
              />
              <label className="form-check-label" htmlFor="pickupSelf">
                รับด้วยตนเองที่สปอร์ตคลับ
              </label>
            </div>

            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="keycard"
                id="pickupDelivery"
                value="delivery"
                checked={keycardOption === "delivery"}
                onChange={(e) => setKeycardOption(e.target.value)}
              />
              <label className="form-check-label" htmlFor="pickupDelivery">
                ส่งที่บ้าน (กรุณาใส่ที่อยู่)
              </label>
            </div>

            <textarea
              id="address"
              className="form-control mt-2"
              placeholder="Address"
              rows={3}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>

          {/* ชำระค่าสมัครผ่านธนาคาร */}
          <div className="mb-3">
            <label htmlFor="bankKasikorn" className="form-label">
              ชำระค่าสมัครผ่านธนาคาร :
            </label>

            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="bank"
                id="bankThaipanich"
                value="SCB"
                checked={bankOption === "SCB"}
                onChange={(e) => setBankOption(e.target.value)}
              />
              <label className="form-check-label" htmlFor="bankThaipanich">
                ธ.ไทยพาณิชย์
              </label>
            </div>

            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="bank"
                id="bankKasikorn"
                value="Kasikorn"
                checked={bankOption === "Kasikorn"}
                onChange={(e) => setBankOption(e.target.value)}
              />
              <label className="form-check-label" htmlFor="bankKasikorn">
                ธ.กสิกรไทย
              </label>
            </div>

            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="bank"
                id="bankKrungthep"
                value="BKK"
                checked={bankOption === "BKK"}
                onChange={(e) => setBankOption(e.target.value)}
              />
              <label className="form-check-label" htmlFor="bankKrungthep">
                ธ.กรุงเทพ
              </label>
            </div>
          </div>

          {/* แนบหลักฐานการโอนเงิน */}
          <div className="mb-3">
            <label htmlFor="transferProof" className="form-label">
              แนบหลักฐานการโอนเงิน
            </label>
            <input
              className="form-control"
              type="file"
              id="transferProof"
              ref={fileRef}
            />
          </div>

          {/* Buttons */}
          <div className="text-center">
            <button
              type="button"
              className="btn btn-success btn-sm text-white me-2"
              onClick={handleSubmit}
            >
              Submit
            </button>
            <button
              type="button"
              className="btn btn-danger btn-sm text-white"
              onClick={handleReset}
            >
              Reset
            </button>
          </div>

        </div>
      </div>

      {/* ===== RESULT TABLE ===== */}
      {submittedData && (
        <table className="table table-striped table-bordered border-primary mt-4 w-50 mx-auto">
          <thead>
            <tr>
              <th colSpan={2} className="table-warning text-center">
                <h4 className="fw-bold mb-0">ข้อมูลที่ส่งขึ้นไป</h4>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>ชื่อ:</td>
              <td>{submittedData.name}</td>
            </tr>
            <tr>
              <td>การรับคีย์การ์ด:</td>
              <td>{submittedData.keycard}</td>
            </tr>
            <tr>
              <td>ที่อยู่:</td>
              <td>{submittedData.address}</td>
            </tr>
            <tr>
              <td>ธนาคาร:</td>
              <td>{submittedData.bank}</td>
            </tr>
            <tr>
              <td>ไฟล์รูป:</td>
              <td>{submittedData.fileName}</td>
            </tr>
          </tbody>
        </table>
      )}
    </>
  );
}

export default Form;
import React from "react";
import "./CV.css";

function App() {
  const cv = {
    name: "Nguyễn Văn Hải",
    title: "Sinh viên CNTT",
    email: "22t1020101@husc.edu.vn",
    phone: "0327277791",
    address: "Nha Trang, Khánh Hòa, Việt Nam",
    summary:
      "Tôi là một sinh viên yêu thích công nghệ, đam mê lập trình web và luôn muốn học hỏi thêm kiến thức mới.",
    skills: ["HTML", "CSS", "JavaScript", "React", "C#", "Java"],
    education: [
      {
        school: "Đại học Khoa học Huế",
        degree: "Cử nhân Công nghệ Thông tin",
        year: "2022 - nay"
      },
      {
        school: "THPT Nguyễn Văn Trỗi",
        degree: "Tốt nghiệp THPT",
        year: "2019 - 2022"
      }
    ],
    experience: [
      {
        company: "CLB Lập trình HUSC",
        role: "Thành viên",
        year: "2023 - nay",
        details: "Tham gia các hoạt động học tập nhóm, làm project nhỏ về web app."
      }
    ],
    projects: [
      {
        name: "Website Bán Vé Xem Phim",
        tech: "HTML, CSS, JS, Java, SQL Sever",
        desc: "Xây dựng 1 web hoàn chỉnh về mua bán vé quản lí Admin."
      },
    ],
    hobbies: ["Đọc sách", "Chơi game", "Lập trình", "Du lịch"]
  };

  return (
    <div className="cv-container">
      {/* Header */}
      <div className="cv-header">
        <img src="CV.jpg" alt="avatar" className="avatar" />
        <div>
          <h1>{cv.name}</h1>
          <h3>{cv.title}</h3>
        </div>
      </div>

      {/* Info */}
      <div className="cv-info">
        <p>📧 {cv.email}</p>
        <p>📞 {cv.phone}</p>
        <p>📍 {cv.address}</p>
      </div>

      {/* Summary */}
      <div className="cv-section">
        <h2>Giới thiệu</h2>
        <p>{cv.summary}</p>
      </div>

      {/* Skills */}
<div className="cv-section cv-skills">
  <h2>Kỹ năng</h2>
  <ul>
    {cv.skills.map((skill, index) => (
      <li key={index}>{skill}</li>
    ))}
  </ul>
</div>
    


      {/* Projects */}
      <div className="cv-section">
        <h2>Dự án Từng Làm</h2>
        {cv.projects.map((proj, index) => (
          <div key={index}>
            <h4>{proj.name}</h4>
            <p>
              <strong>Công nghệ:</strong> {proj.tech}
            </p>
            <p>{proj.desc}</p>
          </div>
        ))}
      </div>

      {/* Hobbies */}
      <div className="cv-section cv-hobbies">
        <h2>Sở thích</h2>
        <ul>
          {cv.hobbies.map((hobby, index) => (
            <li key={index}>{hobby}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;

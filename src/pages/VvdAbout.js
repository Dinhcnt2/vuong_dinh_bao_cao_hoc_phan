import React from 'react';

export default function VvdAbout() {
  return (
    <div
      style={{
        maxWidth: '900px',
        margin: '50px auto',
        padding: '30px',
        borderRadius: '15px',
        background: 'linear-gradient(135deg, #ff9a9e 0%, #fad0c4 50%, #fbc2eb 100%)',
        color: '#fff',
        boxShadow: '0 10px 20px rgba(0,0,0,0.2)',
        fontFamily: '"Comic Sans MS", cursive, sans-serif',
        lineHeight: '1.8',
      }}
    >
      <h2 style={{ textAlign: 'center', marginBottom: '30px', fontSize: '2.5rem', textShadow: '2px 2px 5px #000' }}>
        Giới thiệu về <span style={{ color: '#ffd700' }}>Shop Giày Dép Vương Định</span>
      </h2>

      <p>
        Chào mừng bạn đến với <strong style={{ color: '#ffeb3b' }}>Shop Giày Dép Vương Định</strong> – nơi mang đến những đôi giày
        <span style={{ color: '#00ffea' }}> chất lượng</span>, <span style={{ color: '#ff6f61' }}>thời trang</span> và
        <span style={{ color: '#00ff00' }}> thoải mái</span> nhất cho mọi lứa tuổi. Với sứ mệnh mang lại trải nghiệm
        <span style={{ color: '#ffea00' }}> mua sắm tuyệt vời</span>, chúng tôi luôn cập nhật các mẫu giày mới, đa dạng từ
        <span style={{ color: '#ff69b4' }}> sneaker</span>, <span style={{ color: '#1e90ff' }}>giày thể thao</span> đến
        <span style={{ color: '#ffa500' }}> giày công sở</span>.
      </p>

      <p>
        Chúng tôi tin rằng mỗi đôi giày không chỉ là vật dụng để đi lại mà còn là <strong style={{ color: '#00ffff' }}>phong cách</strong>,
        là <strong style={{ color: '#ff4500' }}>cá tính</strong> của người mang. Vì vậy, Shop Giày Dép Vương Định luôn chú trọng vào
        <span style={{ color: '#adff2f' }}> chất lượng sản phẩm</span>, kiểu dáng hiện đại và giá cả hợp lý để mọi khách hàng đều hài lòng.
      </p>

      <p>
        Đội ngũ nhân viên của chúng tôi luôn sẵn sàng tư vấn, hỗ trợ khách hàng trong việc chọn lựa sản phẩm phù hợp nhất.
        Hãy ghé thăm cửa hàng hoặc đặt hàng trực tuyến để trải nghiệm dịch vụ tận tâm và sản phẩm chất lượng tại
        <strong style={{ color: '#ffb6c1' }}> Shop Giày Dép Vương Định</strong>.
      </p>

      <p
        style={{
          textAlign: 'center',
          marginTop: '40px',
          fontStyle: 'italic',
          fontSize: '1.2rem',
          textShadow: '1px 1px 3px #000',
        }}
      >
        "Chất lượng, thời trang và sự hài lòng của khách hàng là ưu tiên hàng đầu của chúng tôi."
      </p>
    </div>
  );
}

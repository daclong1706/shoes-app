import React, { useState } from "react";
import shoesApi from "../api/shoesApi";

const AddShoeForm = () => {
  const [formData, setFormData] = useState({
    productId: "", // ID sản phẩm tự nhập
    name: "",
    type: "",
    brand: "",
    price: "",
    description: "",
    discountPercentage: "", // Giảm giá chung cho sản phẩm
    sizes: "",
    similarProductIds: "",
    benefits: "",
    productDetails: "",
    origins: "",
    label: "",
    colors: [
      {
        colorId: "",
        colorName: "",
        colorCode: "",
        colorImage: "", // Hình ảnh đại diện cho màu sắc
        quantity: 0,
        images: "",
        country: "",
        discountPercentage: "",
      },
    ],
    features: [{ description: "", image: "" }],
    reviews: [{ username: "", date: "", rating: 0, comment: "" }],
  });
  const Id = `${formData.productId}-${formData.colors.length + 100}`;
  formData.colors[0].colorId = Id;
  // Xử lý thay đổi khi nhập liệu
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  const handleAddColor = () => {
    const colorId = `${formData.productId}-${formData.colors.length + 100}`;
    setFormData({
      ...formData,
      colors: [
        ...formData.colors,
        {
          colorId: colorId,
          colorName: "",
          colorCode: "",
          colorImage: "",
          quantity: 0,
          images: "",
          country: "",
          discountPercentage: "",
        },
      ],
    });
  };

  // Thay đổi thông tin màu sắc
  const handleColorChange = (index, field, value) => {
    const updatedColors = [...formData.colors];
    updatedColors[index][field] = value;
    setFormData({ ...formData, colors: updatedColors });
  };

  // Thêm tính năng
  const handleAddFeature = () => {
    setFormData({
      ...formData,
      features: [...formData.features, { description: "", image: "" }],
    });
  };

  // Thay đổi thông tin tính năng
  const handleFeatureChange = (index, field, value) => {
    const updatedFeatures = [...formData.features];
    updatedFeatures[index][field] = value;
    setFormData({ ...formData, features: updatedFeatures });
  };

  // Thêm đánh giá
  const handleAddReview = () => {
    setFormData({
      ...formData,
      reviews: [
        ...formData.reviews,
        { username: "", date: "", rating: 0, comment: "" },
      ],
    });
  };

  // Thay đổi thông tin đánh giá
  const handleReviewChange = (index, field, value) => {
    const updatedReviews = [...formData.reviews];
    updatedReviews[index][field] = value;
    setFormData({ ...formData, reviews: updatedReviews });
  };

  // Gửi form
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("FormData to be submitted:", formData);
    try {
      await shoesApi.createShoe(formData);
      alert("Sản phẩm được thêm thành công!");
    } catch (error) {
      console.error("Failed to create product", error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Thêm Sản Phẩm Giày - Thông Tin Cơ Bản</h2>

      <div>
        <label>ID sản phẩm:</label>
        <input
          type="text"
          name="productId"
          value={formData.productId}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label>Tên sản phẩm:</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label>Thương hiệu:</label>
        <input
          type="text"
          name="brand"
          value={formData.brand}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label>Loại sản phẩm:</label>
        <input
          type="text"
          name="type"
          value={formData.type}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Giá:</label>
        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label>Mô tả:</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Phần trăm giảm giá (chung cho sản phẩm):</label>
        <input
          type="number"
          name="discountPercentage"
          value={formData.discountPercentage}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Kích thước (ngăn cách bằng dấu phẩy):</label>
        <input
          type="text"
          name="sizes"
          value={formData.sizes}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Sản phẩm tương tự (ngăn cách bằng dấu phẩy):</label>
        <input
          type="text"
          name="similarProductIds"
          value={formData.similarProductIds}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Lợi ích (ngăn cách bằng dấu phẩy):</label>
        <input
          type="text"
          name="benefits"
          value={formData.benefits}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Chi tiết sản phẩm (ngăn cách bằng dấu phẩy):</label>
        <input
          type="text"
          name="productDetails"
          value={formData.productDetails}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Xuất xứ sản phẩm:</label>
        <input
          type="text"
          name="origins"
          value={formData.origins}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Nhãn sản phẩm:</label>
        <input
          type="text"
          name="label"
          value={formData.label}
          onChange={handleChange}
        />
      </div>

      <h3>Colors</h3>
      {formData.colors.map((color, index) => (
        <div key={index}>
          <input
            type="text"
            placeholder="Tên màu"
            value={color.colorName}
            onChange={(e) =>
              handleColorChange(index, "colorName", e.target.value)
            }
          />
          <input
            type="text"
            placeholder="Mã màu (ví dụ: #FFFFFF)"
            value={color.colorCode}
            onChange={(e) =>
              handleColorChange(index, "colorCode", e.target.value)
            }
          />
          <input
            type="text"
            placeholder="Hình ảnh đại diện (URL)"
            value={color.colorImage}
            onChange={(e) =>
              handleColorChange(index, "colorImage", e.target.value)
            }
          />
          <input
            type="number"
            placeholder="Số lượng"
            value={color.quantity}
            onChange={(e) =>
              handleColorChange(index, "quantity", e.target.value)
            }
            required
          />
          <input
            type="text"
            placeholder="Ảnh chi tiết (ngăn cách bằng dấu phẩy)"
            value={color.images}
            onChange={(e) => handleColorChange(index, "images", e.target.value)}
          />
          <input
            type="text"
            placeholder="Quốc gia sản xuất (ngăn cách bằng dấu phẩy)"
            value={color.country}
            onChange={(e) =>
              handleColorChange(index, "country", e.target.value)
            }
          />
          <input
            type="number"
            placeholder="Phần trăm giảm giá cho màu này"
            value={color.discountPercentage}
            onChange={(e) =>
              handleColorChange(index, "discountPercentage", e.target.value)
            }
          />
        </div>
      ))}
      <button type="button" onClick={handleAddColor}>
        Thêm Màu
      </button>

      <h3>Tính Năng</h3>
      {formData.features.map((feature, index) => (
        <div key={index}>
          <input
            type="text"
            placeholder="Mô tả tính năng"
            value={feature.description}
            onChange={(e) =>
              handleFeatureChange(index, "description", e.target.value)
            }
          />
          <input
            type="text"
            placeholder="Ảnh tính năng URL"
            value={feature.image}
            onChange={(e) =>
              handleFeatureChange(index, "image", e.target.value)
            }
          />
        </div>
      ))}
      <button type="button" onClick={handleAddFeature}>
        Thêm Tính Năng
      </button>

      <h3>Đánh Giá</h3>
      {formData.reviews.map((review, index) => (
        <div key={index}>
          <input
            type="text"
            placeholder="Tên người dùng"
            value={review.username}
            onChange={(e) =>
              handleReviewChange(index, "username", e.target.value)
            }
          />
          <input
            type="date"
            placeholder="Ngày"
            value={review.date}
            onChange={(e) => handleReviewChange(index, "date", e.target.value)}
          />
          <input
            type="number"
            placeholder="Đánh giá (1-5)"
            value={review.rating}
            onChange={(e) =>
              handleReviewChange(index, "rating", e.target.value)
            }
          />
          <textarea
            placeholder="Bình luận"
            value={review.comment}
            onChange={(e) =>
              handleReviewChange(index, "comment", e.target.value)
            }
          />
        </div>
      ))}
      <button type="button" onClick={handleAddReview}>
        Thêm Đánh Giá
      </button>

      <button type="submit">Thêm Sản Phẩm Giày</button>
    </form>
  );
};

export default AddShoeForm;

let products = [
{ id: "P01", name: "Laptop MacBook Pro M3", price: 2000, category: "Laptop", inStock: true },
{ id: "P02", name: "Chuột không day Logitech", price: 45, category: "Phu kien", inStock: true },
{ id: "P03", name: "Ban phím cơ Keychron", price: 95, category: "Phụ kien", inStock: false },
{ id: "P04", name: "Man hinh Dell UltraSharp", price: 450, category: "Man hinh", inStock: true },
{ id: "P05", name: "Tai nghe Sony WH-1000XM5", price: 350, category: "Phy kiện", inStock: true }
];

function findProductById(productList, productId) {
  let result = productList.find(product => product.id === productId);

  if (result) {
    console.log(result);
  } else {
    console.log("Không tìm thấy sản phẩm");
  }
}

findProductById(products, "P03");

function checkPriceValidity(productList) {
  let isValid = productList.every(product => product.price > 0);

  if (isValid) {
    console.log("Dữ liệu bảng giá ok");
  } else {
    console.log("Sản phẩm chưa update giá");
  }
}

checkPriceValidity(products);

function formatCatalogDisplay(productList) {
  let catalogDisplay = productList.map(product => {
    let status = product.inStock ? "Còn hàng" : "Hết hàng";

    return `${product.name} - Giá: $${product.price} | Trạng thái: ${status}`;
  });

  return catalogDisplay;
}

let catalogDisplay = formatCatalogDisplay(products);
console.log(catalogDisplay);
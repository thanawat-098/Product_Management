<template>
    <div>
      <h2>สินค้า</h2>
      <button
        @click="
          showForm = true;
          editProduct = null;
        "
      >
        เพิ่มสินค้า
      </button>
  
      <table border="1" cellspacing="0" cellpadding="5">
        <thead>
          <tr>
            <th>ชื่อสินค้า</th>
            <th>หมวดหมู่</th>
            <th>จัดการ</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="product in products" :key="product._id">
            <td>{{ product.name }}</td>
            <td>{{ product.categoryName }}</td>
            <td>
              <button @click="editProductData(product)">แก้ไข</button>
              <button @click="deleteProductData(product._id)">ลบ</button>
            </td>
          </tr>
        </tbody>
      </table>
  
      <ProductForm
        v-if="showForm"
        :product="editProduct"
        @saved="fetchProducts"
        @close="showForm = false"
      />
    </div>
  </template>
  
  <script>
  import { ref, onMounted } from "vue";
  import { productAPI, categoryAPI } from "../api";
  import ProductForm from "./ProductForm.vue";
  
  export default {
    components: { ProductForm },
    setup() {
      const products = ref([]);
      const showForm = ref(false);
      const editProduct = ref(null);
  
      const fetchProducts = async () => {
        try {
          // ดึงข้อมูลสินค้าและหมวดหมู่พร้อมกันเพื่อประสิทธิภาพ
          const [productsRes, categoriesRes] = await Promise.all([
            productAPI.getAll(),
            categoryAPI.getAll(),
          ]);
  
          // สร้าง Map เพื่อให้การค้นหาหมวดหมู่เร็วขึ้น
          const categoriesMap = new Map(
            categoriesRes.data.map((cat) => [cat._id, cat.name])
          );
  
          // รวมข้อมูลสินค้าและชื่อหมวดหมู่เข้าด้วยกัน
          products.value = productsRes.data.map((product) => ({
            ...product,
            categoryName: categoriesMap.get(
              // ใช้ ID จาก Object ในกรณีที่ categoryId ถูกส่งมาเป็น Object
              typeof product.categoryId === "object"
                ? product.categoryId._id
                : product.categoryId
            ) || "-",
          }));
  
          showForm.value = false;
        } catch (error) {
          console.error("Error fetching products:", error);
        }
      };
  
      const editProductData = (product) => {
        editProduct.value = product;
        showForm.value = true;
      };
  
      const deleteProductData = async (id) => {
        if (confirm("ต้องการลบสินค้านี้ใช่หรือไม่?")) {
          try {
            await productAPI.delete(id);
            fetchProducts();
          } catch (error) {
            console.error("Error deleting product:", error);
          }
        }
      };
  
      onMounted(fetchProducts);
  
      return {
        products,
        showForm,
        editProduct,
        editProductData,
        deleteProductData,
        fetchProducts,
      };
    },
  };
  </script>
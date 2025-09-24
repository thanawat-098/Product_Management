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
      const res = await productAPI.getAll();
      const categories = await categoryAPI.getAll();
      products.value = res.data.map((p) => ({
        ...p,
        categoryName:
          categories.data.find((c) => c._id === p.categoryId)?.name || "-",
      }));
      showForm.value = false;
    };

    const editProductData = (product) => {
      editProduct.value = product;
      showForm.value = true;
    };

    const deleteProductData = async (id) => {
      if (confirm("ต้องการลบสินค้านี้ใช่หรือไม่?")) {
        await productAPI.delete(id);
        fetchProducts();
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

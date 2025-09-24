<template>
  <div>
    <h2>หมวดหมู่</h2>
    <button
      @click="
        showForm = true;
        editCategory = null;
      "
    >
      เพิ่มหมวดหมู่
    </button>

    <table border="1" cellspacing="0" cellpadding="5">
      <thead>
        <tr>
          <th>ชื่อหมวดหมู่</th>
          <th>จัดการ</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="category in categories" :key="category._id">
          <td>{{ category.name }}</td>
          <td>
            <button @click="editCategoryData(category)">แก้ไข</button>
            <button @click="deleteCategoryData(category._id)">ลบ</button>
          </td>
        </tr>
      </tbody>
    </table>

    <CategoryForm
      v-if="showForm"
      :category="editCategory"
      @saved="fetchCategories"
      @close="showForm = false"
    />
  </div>
</template>

<script>
import { ref, onMounted } from "vue";
import { categoryAPI } from "../api";
import CategoryForm from "./CategoryForm.vue";

export default {
  components: { CategoryForm },
  setup() {
    const categories = ref([]);
    const showForm = ref(false);
    const editCategory = ref(null);

    const fetchCategories = async () => {
      const res = await categoryAPI.getAll();
      categories.value = res.data;
      showForm.value = false;
    };

    const editCategoryData = (category) => {
      editCategory.value = category;
      showForm.value = true;
    };

    const deleteCategoryData = async (id) => {
      if (confirm("ต้องการลบหมวดหมู่ใช่หรือไม่?")) {
        await categoryAPI.delete(id);
        fetchCategories();
      }
    };

    onMounted(fetchCategories);

    return {
      categories,
      showForm,
      editCategory,
      editCategoryData,
      deleteCategoryData,
      fetchCategories,
    };
  },
};
</script>

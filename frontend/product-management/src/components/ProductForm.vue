<template>
    <div>
      <h3>{{ product ? "แก้ไขสินค้า" : "เพิ่มสินค้า" }}</h3>
      <form @submit.prevent="submitForm">
        <input v-model="form.name" placeholder="ชื่อสินค้า" />
        <span v-if="errors.name" style="color: red">{{ errors.name }}</span>
        <br />
  
        <input v-model="form.description" placeholder="คำอธิบายสินค้า" />
        <span v-if="errors.description" style="color: red">{{
          errors.description
        }}</span>
        <br />
  
        <input
          type="number"
          v-model.number="form.price"
          placeholder="ราคาสินค้า"
        />
        <span v-if="errors.price" style="color: red">{{ errors.price }}</span>
        <br />
  
        <select v-model="form.categoryId">
          <option value="">-- เลือกหมวดหมู่ --</option>
          <option v-for="cat in categories" :key="cat._id" :value="cat._id">
            {{ cat.name }}
          </option>
        </select>
        <span v-if="errors.categoryId" style="color: red">{{
          errors.categoryId
        }}</span>
        <br />
  
        <button type="submit">บันทึก</button>
        <button type="button" @click="$emit('close')">ยกเลิก</button>
      </form>
    </div>
  </template>
  
  <script>
  import { ref, watch, onMounted } from "vue";
  import { productAPI, categoryAPI } from "../api";
  
  export default {
    props: ["product"],
    setup(props, { emit }) {
      const form = ref({
        name: "",
        description: "",
        price: null,
        categoryId: "",
      });
      const errors = ref({});
      const categories = ref([]);
  
      const fetchCategories = async () => {
        const res = await categoryAPI.getAll();
        categories.value = res.data;
      };
  
      watch(
        () => props.product,
        (val) => {
          form.value = val
            ? {
                ...val,
                // ดึงเฉพาะ _id จาก categoryId ที่เป็น Object
                categoryId: val.categoryId?._id || "",
                description: val.description || "",
                price: val.price || null,
              }
            : { name: "", description: "", price: null, categoryId: "" };
          errors.value = {};
        },
        { immediate: true }
      );
  
      onMounted(fetchCategories);
  
      const validate = () => {
        errors.value = {};
        if (!form.value.name.trim()) errors.value.name = "กรุณากรอกชื่อสินค้า";
        if (!form.value.description.trim())
          errors.value.description = "กรุณากรอกคำอธิบายสินค้า";
        if (!form.value.price || form.value.price <= 0)
          errors.value.price = "กรุณากรอกราคาสินค้าให้ถูกต้อง";
        if (!form.value.categoryId)
          errors.value.categoryId = "กรุณาเลือกหมวดหมู่";
        return Object.keys(errors.value).length === 0;
      };
  
      const submitForm = async () => {
        if (!validate()) return;
        try {
          if (form.value._id) {
            await productAPI.update(form.value._id, form.value);
          } else {
            await productAPI.create(form.value);
          }
          emit("saved");
        } catch (error) {
          console.error("Error submitting form:", error);
        }
      };
  
      return { form, errors, categories, submitForm };
    },
  };
  </script>
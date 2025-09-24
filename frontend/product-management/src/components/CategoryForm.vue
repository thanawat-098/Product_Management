<template>
  <div>
    <h3>{{ category ? "แก้ไขหมวดหมู่" : "เพิ่มหมวดหมู่" }}</h3>
    <form @submit.prevent="submitForm">
      <input v-model="form.name" placeholder="ชื่อหมวดหมู่" />
      <span v-if="errors.name" style="color: red">{{ errors.name }}</span>
      <br />
      <button type="submit">บันทึก</button>
      <button type="button" @click="$emit('close')">ยกเลิก</button>
    </form>
  </div>
</template>

<script>
import { ref, watch } from "vue";
import { categoryAPI } from "../api";

export default {
  props: ["category"],
  setup(props, { emit }) {
    const form = ref({ name: "" });
    const errors = ref({});

    watch(
      () => props.category,
      (val) => {
        form.value = val ? { ...val } : { name: "" };
        errors.value = {};
      },
      { immediate: true }
    );

    const validate = () => {
      errors.value = {};
      if (!form.value.name.trim()) errors.value.name = "กรุณากรอกชื่อหมวดหมู่";
      return Object.keys(errors.value).length === 0;
    };

    const submitForm = async () => {
      if (!validate()) return;
      if (form.value._id) {
        await categoryAPI.update(form.value._id, { name: form.value.name });
      } else {
        await categoryAPI.create({ name: form.value.name });
      }
      emit("saved");
    };

    return { form, errors, submitForm };
  },
};
</script>

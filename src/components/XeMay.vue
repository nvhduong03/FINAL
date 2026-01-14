<script setup>
import { ref } from "vue";

const xemays = ref([
  {id:"1",ten:"SH Italy",hang:"Honda",dungTich:"150cc",loaiXe:"Xe ga nhập"},
  {id:"2",ten:"Super Cub",hang:"Honda",dungTich:"50cc",loaiXe:"Xe số"},
  {id:"3",ten:"SH Mode",hang:"Honda",dungTich:"125cc",loaiXe:"Xe ga"},
]);

const isEditing = ref(false);

const form = ref({
  id:null,
  ten:"",
  hang:"",
  dungTich:"",
  loaiXe:"",
});

function addXeMay() {
  xemays.value.push({
    id: xemays.value.length + 1,
    ten: form.value.ten,
    hang: form.value.hang,
    dungTich: form.value.dungTich,
    loaiXe: form.value.loaiXe,
  });
  resetForm();
}

function editXeMay(x){
  isEditing.value = true;
  form.value = {...x};
}

function updateXeMay() {
  const index = xemays.value.findIndex(
    (x) => x.id === form.value.id
  );
  xemays.value[index] = { ...form.value };
  resetForm();
}

function deleteXeMay(id) {
  xemays.value = xemays.value.filter((x) => x.id !== id);
}

function resetForm() {
  form.value = {
    id: null,
    ten: "",
    hang: "",
    dungTich: "",
    loaiXe: "",
  };
  isEditing.value = false;
}
</script>
<template>
  <div>
    <h2>Quản Lý Xe Máy</h2>

    <form @submit.prevent="isEditing ? updateXeMay() : addXeMay()">
      <table>
        <tr>
          <td>Tên xe</td>
          <td><input v-model="form.ten" /></td>
        </tr>
        <tr>
          <td>Hãng xe</td>
          <td><input v-model="form.hang" /></td>
        </tr>
        <tr>
          <td>Dung Tích</td>
          <td><input v-model="form.dungTich" /></td>
        </tr>
        <tr>
          <td>Loại Xe</td>
          <td><input v-model="form.loaiXe" /></td>
        </tr>
        <tr>
          <td></td>
          <td>
            <button type="submit">
              {{ isEditing ? "Update" : "Add" }}
            </button>
            <button
              v-if="isEditing"
              type="button"
              @click="resetForm"
            >
              Cancel
            </button>
          </td>
        </tr>
      </table>
    </form>

    <br />

    <table border="1" cellpadding="6">
      <thead>
        <tr>
          <th>ID</th>
          <th>Tên xe</th>
          <th>Hãng xe</th>
          <th>Dung tích</th>
          <th>Loại xe</th>
          <th>Chức năng</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="x in xemays" :key="x.id">
          <td>{{ x.id }}</td>
          <td>{{ x.ten }}</td>
          <td>{{ x.hang }}</td>
          <td>{{ x.dungTich }}</td>
          <td>{{ x.loaiXe }}</td>
          <td>
            <button @click="editXeMay(x)">Edit</button>
            <button @click="deleteXeMay(x.id)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template> 

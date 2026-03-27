import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addTodo,
  ApiImage,
  checkStatus,
  deleteImg,
  deleteTodo,
  editTodo,
  GetTodo,
} from "./reducers/todo";
import { Controller, useForm } from "react-hook-form";
import { Button, Modal, Input, Switch } from "antd";

const App = () => {
  let { data } = useSelector((store: any) => store.todo);
  let d = useDispatch();

  useEffect(() => {
    d(GetTodo());
  }, [d]);

  let [addModal, setAddModal] = useState(false);
  let [editModal, setEditModal] = useState(false);
  let [imgModal, setImgModal] = useState(false);
  let [idx, setIdx] = useState(null);

  let { control, handleSubmit, reset, setValue, register } = useForm();

  const onSubmit = (data: any) => {
    let form = new FormData();
    form.append("Name", data.name);
    form.append("Description", data.description);

    if (data.file) {
      for (let i = 0; i < data.file.length; i++) {
        form.append("Images", data.file[i]);
      }
    }

    if (!idx) {
      d(addTodo(form) as any);
      setAddModal(false);
      reset();
    } else {
      d(
        editTodo({
          id: idx,
          name: data.name,
          description: data.description,
        }) as any,
      );
      setEditModal(false);
    }
  };
  const handleEdit = (user: any) => {
    setIdx(user.id);
    setValue("name", user.name);
    setValue("description", user.description);
  };

  return (
    <div>
      <Button onClick={() => setAddModal(true)} className="m-12.5">
        ADD USER +
      </Button>
      <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden shadow-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-2 text-left text-sm font-semibold text-gray-600">
              Name
            </th>
            <th className="px-4 py-2 text-left text-sm font-semibold text-gray-600">
              Desc
            </th>
            <th className="px-4 py-2 text-left text-sm font-semibold text-gray-600">
              Image
            </th>
            <th className="px-4 py-2 text-left text-sm font-semibold text-gray-600">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((e: any) => {
            return (
              <tr key={e.id} className="border-t hover:bg-gray-50 transition">
                <td className="px-4 py-2">{e.name}</td>
                <td className="px-4 py-2 text-gray-600">{e.description}</td>

                <td className="px-4 py-2">
                  <div className="flex flex-wrap gap-3">
                    {e.images.map((img: any) => {
                      return (
                        <div
                          key={img.id}
                          className="flex flex-col items-center gap-1"
                        >
                          <img
                            src={`${ApiImage}/${img.imageName}`}
                            alt=""
                            className="w-[100px] h-[80px] object-cover rounded-md border"
                          />
                          <button
                            onClick={() => d(deleteImg(img.id))}
                            className="text-xs bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                          >
                            Delete
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </td>

                <td className="px-4 py-2">
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setEditModal(true);
                        handleEdit(e);
                      }}
                      className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => d(deleteTodo(e.id))}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                    <Switch
                      checked={e.isCompleted}
                      onChange={() => d(checkStatus(e.id) as any)}
                    />
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <Modal open={addModal} onCancel={() => setAddModal(false)} footer={null}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Controller
            name="name"
            control={control}
            render={({ field }) => <Input {...field} placeholder="Name" />}
          />

          <Controller
            name="description"
            control={control}
            render={({ field }) => (
              <Input {...field} placeholder="Description" />
            )}
          />

          <input type="file" multiple {...register("file")} />

          <button type="submit">Save</button>
        </form>
      </Modal>

      <Modal
        open={editModal}
        onCancel={() => setEditModal(false)}
        footer={null}
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          <Controller
            name="name"
            control={control}
            render={({ field }) => <Input {...field} />}
          />

          <Controller
            name="description"
            control={control}
            render={({ field }) => <Input {...field} />}
          />

          <button type="submit">Save</button>
        </form>
      </Modal>
    </div>
  );
};

export default App;

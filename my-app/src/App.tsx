import { useEffect, useState } from "react";
import axios from "axios";
import { useFormik } from "formik";
import "./App.css";

export interface IData {
  id: number;
  isCompleted: boolean;
  images: IImages[];
  name: string;
  description: string;
}

interface IImages {
  id: number;
  imageName: string;
}

interface INewTodo {
  name: string;
  description: string;
  Image: Blob;
}

const App = () => {
  const [data, setData] = useState<IData[]>([]);
  const [open, setOpen] = useState(false);

  const api = "https://to-dos-api.softclub.tj/api/to-dos";
  const apiImage = "https://to-dos-api.softclub.tj/images";

  const getData = async () => {
    try {
      const { data } = await axios.get(api);
      setData(data.data);
    } catch (error) {
      console.error(error);
    }
  };

  const addData = async (newTodo: INewTodo | FormData) => {
    try {
      await axios.post(api, newTodo);
      getData();
    } catch (error) {
      console.error(error);
    }
  };

  const { values, handleChange, handleSubmit, resetForm, setFieldValue } =
    useFormik({
      initialValues: {
        Name: "",
        Description: "",
        Images: "",
      },
      onSubmit: (value) => {
        const formdata = new FormData();
        for (const key in value) {
          formdata.append(key, value[key]);
        }

        addData(formdata);
        setOpen(false);
        resetForm();
      },
    });

  useEffect(() => {
    getData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <button
        onClick={() => setOpen(true)}
        className="px-5 py-2 bg-blue-600 text-white font-semibold rounded shadow hover:bg-blue-700"
      >
        Add Item
      </button>

      {open && (
        <div
          className="fixed inset-0 bg-black/40 flex items-center justify-center"
          onClick={() => setOpen(false)}
        >
          <div
            className="bg-white w-[400px] p-6 rounded-lg shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold mb-4">Add Item</h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input
                value={values.Name}
                name="Name"
                type="text"
                onChange={handleChange}
                placeholder="Name"
                className="border px-3 py-2 rounded"
              />

              <input
                value={values.Description}
                name="Description"
                type="text"
                onChange={handleChange}
                placeholder="Description"
                className="border px-3 py-2 rounded"
              />

              <input
                type="file"
                multiple
                onChange={(e) => setFieldValue("Images", e.target.files?.[0])}
                className="border px-3 py-2 rounded"
              />

              <button
                type="submit"
                className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
              >
                Add
              </button>
            </form>

            <button
              className="mt-4 w-full bg-gray-300 py-2 rounded hover:bg-gray-400"
              onClick={() => setOpen(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {data?.map((e: IData) => (
          <div
            key={e.id}
            className="bg-white p-4 rounded-lg shadow flex flex-col gap-3"
          >
            <h1 className="text-lg font-bold">{e.name}</h1>
            <p className="text-gray-600">{e.description}</p>

            <div className="flex gap-4 flex-wrap">
              {e.images.map((image: IImages) => {
                const isVideo = image.imageName.endsWith("mp4")||image.imageName.endsWith("MP4");

                return isVideo ? (
                  <video
                    key={image.id}
                    src={`${apiImage}/${image.imageName}`}
                    controls
                    className="w-32 h-32 bg-black rounded"
                  />
                ) : (
                  <img
                    key={image.id}
                    src={`${apiImage}/${image.imageName}`}
                    alt=""
                    className="w-32 h-32 object-cover rounded"
                  />
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;

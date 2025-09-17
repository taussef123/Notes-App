import {File, Plus, SquarePen,Trash2} from "lucide-react"
import { useState } from "react";
import "@ant-design/v5-patch-for-react-19";
import {Divider, Input, Modal,Form, Button, Empty} from "antd"

import {nanoid} from "nanoid"

import moment from "moment"

import { useNote } from "./zustand/useNote";


function App(){
  const[open,setOpen]=useState(false)
  const[read,setRead]=useState(null)
  const[editId,setEditId]=useState(null)

  

  const [form]=Form.useForm()

  const {notes,setNote,deleteNote,updateNote}=useNote()

  const handleClose = ()=>{
    setOpen(false)
    form.resetFields()
    setEditId(null)
  }
 
  const createNote = (values)=>{
    values.id=nanoid()
    values.date = new Date()
      setNote(values)
      handleClose()
    

  }

  const removeNote = (id)=>{
    deleteNote(id)
    setRead(null)

  }

  const editNote = (item)=>{
    setOpen(true)
    form.setFieldsValue(item)
    setEditId(item.id)

  }

  const saveNote = (values)=>{
    values.date = new Date()
  updateNote(editId, values);
  setRead(values)
   handleClose()

  }


  return (
    <div className="min-h-screen bg-gray-200 ">
      <aside className=" overflow-auto px-4 py-8 bg-[linear-gradient(48deg,_#00c6ff,_#0072ff,_hsl(279.5,_69.484964836324%,_56.058147941613406%))] w-[300px] fixed h-full top-0 left-0 space-y-6">
        <div className="bg-white p-3 rounded-lg space-y-6">
          {notes.map((item, index) => (
            <button
              onClick={() => setRead(item)}
              className="flex items-start gap-1 hover:bg-gray-100 w-full hover:p-3 duration-300 hover:cursor-pointer"
              key={index}
            >
              <File className="w-4 h-4 mt-[5px]" />
              <div className="flex flex-col">
                <label className="font-medium text-black/80">
                  {item.filename}
                </label>
                <label className="text-xs text-gray-500 text-left capitalize">
                  {moment(item.date).format("DD MMM YYY", "hh:mm A")}
                </label>
              </div>
            </button>
          ))}
        </div>
        <button
          onClick={() => setOpen(true)}
          className=" hover:scale-105 transition-transform duration-300 flex items-center gap-1 bg-rose-500 text-white font-medium w-full py-3 justify-center rounded-lg "
        >
          <Plus />
          New File
        </button>
      </aside>
      <section className="ml-[300px] py-12">
        {read ? (
          <div className="w-10/12 mx-auto bg-white rounded-xl">
            <div className="px-6 py-4 border-b border-gray-300 border-dashed flex justify-between items-center">
              <div>
                <h1 className="text-lg font-medium capitalize">
                  {read.filename}
                </h1>
                <label className="text-gray-500 text-xs">
                  {moment(read.date).format("DD MMM YYY, hh:mm A")}
                </label>
              </div>
              <div className="space-x-3">
                <button
                  onClick={() => editNote(read)}
                  className="bg-green-500 p-2 text-white rounded hover:bg-green-600 hover:scale-105 transition-transform duration-300 cursor-pointer"
                >
                  <SquarePen className="w-3 h-3" />
                </button>

                <button className="bg-rose-500 p-2 text-white rounded hover:bg-rose-600 hover:scale-105 transition-transform duration-300 cursor-pointer">
                  <Trash2
                    onClick={() => removeNote(read.id)}
                    className="w-3 h-3"
                  />
                </button>
              </div>
            </div>
            <div className="p-6">
              <p className="text-gray-500">{read.content}</p>
            </div>
          </div>
        ) : (
          <div className="w-10/12 mx-auto bg-white rounded-xl p-16 flex items-center justify-center">
            <Empty description="Choose a file to read" />
          </div>
        )}
      </section>
      <Modal
        onCancel={handleClose}
        open={open}
        width={"70%"}
        footer={null}
        maskClosable={false}
      >
        <h1 className="text-xl font-semibold">Create a new file</h1>
        <Divider />
        <Form form={form} onFinish={editId ? saveNote: createNote} layout="vertical">
          <Form.Item
            label="Filename"
            name="filename"
            rules={[{ required: true }]}
          >
            <Input size="large" placeholder="Enter file name" />
          </Form.Item>
          <Form.Item
            label="Content"
            name="content"
            rules={[{ required: true }]}
          >
            <Input.TextArea
              size="large"
              placeholder="Content goes here...."
              rows={10}
            />
          </Form.Item>
          <Form.Item>
            {editId ? 
              <Button size="large" type="primary" htmlType="submit" danger>
                Save
              </Button>
             : 
              <Button size="large" type="primary" htmlType="submit">
                Submit
              </Button>
            }
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}


export default App;
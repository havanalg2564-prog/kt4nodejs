import Service from "../models/Service.js";
import fileService from "../services/fileService.js";

class ServiceController {

    async GetAll (req , res){
        try{
            
            const services = await Service.find()
            res.status(200).json(services)
            
        }catch(err){
            res.status(404).json("Ошибка при получении товаров: " + err)
        }
    }


    async GetOne (req, res) {
      try {
        const {id} = req.params
        const service = await Service.findById(id)
        if (!service) {
          return res.status(404).json("Услуга не найдена");
        }
  
        res.status(200).json(service);
      }catch (err) {
        res.status(400).json("Ошибка при получении услуги: " + err);
      }
    }
  async Create(req, res) {
    try {
        
      let filePath = [];

      if (req.files && req.files.images) {
        const files = Array.isArray(req.files.images) ? req.files.images : [req.files.images]
        
        for(const file of files) {
          const checkFile = await fileService.saveFile(file);
          if (!checkFile) {
            return res.send("Ошибка при добавлении файла ", checkFile);
          }
          filePath.push(checkFile)
        }
      }

      const {title,description,price,category} = req.body;
      const service = await Service.create({title,description,price,category,images: filePath ,  userId: req.user._id
      })

      res.status(200).json(service)
    } catch (err) {
        res.status(400).json("Ошибка при создании товара: " + err)
    }
  }


  async editProduct(req , res){
    try{
      const {id} = req.params
      const {title,description,price,category} = req.body;
      const service = await Service.findByIdAndUpdate(id,{title,description,price,category} , {new: true})
       res.status(200).json(service)
    }catch(err){
       res.status(400).json("Ошибка при изменении товара: ", + err)
    }
  }

  async Delete(req,res){
    try {
      const {id} =  req.params
      const serviceDelete = await Service.findByIdAndDelete(id)
      if (!serviceDelete) {
        return res.status(404).json({message:"Товар не найден"})
      }
      return res.status(200).json({message: "Товар успешно удален"})
    } catch (error) {
      return res.status(500).json({message:"ошибка при удалении товара: " + error})
    }
  }
}

export default new ServiceController();

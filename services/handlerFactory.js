const asyncHandler = require("express-async-handler");
const ApiFeatures = require("../utils/apiFeatures");
const ApiError = require("../utils/api_error");

exports.deleteOne = (Model) =>
  asyncHandler(async (req, res, next) => {
    const docs = await Model.findByIdAndDelete(req.params.id);
    if (!docs) {
      return next(new ApiError("No docs for  this ID", 404));
    }
    res.status(204).send();
  });

exports.updateOne = (Model) =>
  asyncHandler(async (req, res, next) => {
    const docs = await Model.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!docs) {
      return next(new ApiError("No docs for  this ID", 404));
    }
    res.status(200).json({ data: docs });
  });

exports.createOne = (Model) =>
  asyncHandler(async (req, res, next) => {
    const docs = await Model.create(req.body);
    res.status(201).json({ data: docs });
  });

exports.getOne = (Model, popOptions) =>
  asyncHandler(async (req, res, next) => {
    let query = Model.findById(req.params.id);
    if (popOptions) query = query.populate(popOptions);
    const docs = await query;
    if (!docs) {
      return next(new ApiError("No docs for  this ID", 404));
    }
    res.status(200).json({ data: docs });
  });

exports.getAll = (Model) =>
  asyncHandler(async (req, res) => {
    let filter = {};
    if (req.filteredObject) {
      filter = req.filteredObject;
    }

    const countDocuments = await Model.countDocuments(filter);
    const apiFeatures = new ApiFeatures(Model.find(filter), req.query)
      .paginate(countDocuments)
      .filter()
      .sort()
      .limitFields()
      .search();
    const docs = await apiFeatures.mongooseQuery;
    res.status(200).json({
      results: docs.length,
      pagination: apiFeatures.pagination,
      data: docs,
    });
  });

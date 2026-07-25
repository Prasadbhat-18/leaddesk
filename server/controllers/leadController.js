const { validationResult } = require('express-validator');
const Lead = require('../models/Lead');

// @desc    Submit new lead enquiry
// @route   POST /api/leads
// @access  Public
const createLead = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array().map((err) => ({ field: err.path, message: err.msg }))
    });
  }

  const { name, email, budget, message } = req.body;

  try {
    const lead = await Lead.create({
      name,
      email,
      budget,
      message,
      status: 'New'
    });

    res.status(201).json({
      success: true,
      message: 'Enquiry submitted successfully! Our team will contact you shortly.',
      data: lead
    });
  } catch (error) {
    console.error('[Create Lead Error]:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to process lead submission. Please try again.'
    });
  }
};

// @desc    Get all leads with search, filtering & pagination
// @route   GET /api/leads
// @access  Private (Admin)
const getLeads = async (req, res) => {
  try {
    const { search, status, page = 1, limit = 10 } = req.query;

    const query = {};

    // Filter by status if provided and valid
    if (status && ['New', 'Contacted', 'Closed'].includes(status)) {
      query.status = status;
    }

    // Search by name or email (real-time regex or text search)
    if (search) {
      const searchRegex = new RegExp(search.trim(), 'i');
      query.$or = [{ name: searchRegex }, { email: searchRegex }];
    }

    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const skip = (pageNum - 1) * limitNum;

    // Fetch leads ordered newest first
    const leads = await Lead.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    const total = await Lead.countDocuments(query);

    res.status(200).json({
      success: true,
      data: leads,
      pagination: {
        total,
        page: pageNum,
        pages: Math.ceil(total / limitNum),
        limit: limitNum
      }
    });
  } catch (error) {
    console.error('[Get Leads Error]:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch leads.'
    });
  }
};

// @desc    Update lead status (New / Contacted / Closed)
// @route   PATCH /api/leads/:id
// @access  Private (Admin)
const updateLeadStatus = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array().map((err) => ({ field: err.path, message: err.msg }))
    });
  }

  const { id } = req.params;
  const { status } = req.body;

  try {
    const lead = await Lead.findById(id);

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: 'Lead not found.'
      });
    }

    lead.status = status;
    await lead.save();

    res.status(200).json({
      success: true,
      message: `Lead status updated to ${status}`,
      data: lead
    });
  } catch (error) {
    console.error('[Update Lead Error]:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update lead status.'
    });
  }
};

// @desc    Get dashboard statistics
// @route   GET /api/leads/stats
// @access  Private (Admin)
const getLeadStats = async (req, res) => {
  try {
    const total = await Lead.countDocuments();
    const newLeads = await Lead.countDocuments({ status: 'New' });
    const contactedLeads = await Lead.countDocuments({ status: 'Contacted' });
    const closedLeads = await Lead.countDocuments({ status: 'Closed' });

    // Recent activity (latest 5 leads)
    const recentLeads = await Lead.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('name email status createdAt budget');

    res.status(200).json({
      success: true,
      stats: {
        total,
        newLeads,
        contactedLeads,
        closedLeads
      },
      recentActivity: recentLeads
    });
  } catch (error) {
    console.error('[Get Stats Error]:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to calculate analytics.'
    });
  }
};

// @desc    Export leads to CSV format
// @route   GET /api/leads/export
// @access  Private (Admin)
const exportLeadsCSV = async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });

    const headers = ['ID', 'Name', 'Email', 'Budget', 'Status', 'Message', 'Submitted Date'];
    const rows = leads.map((lead) => [
      lead._id.toString(),
      `"${lead.name.replace(/"/g, '""')}"`,
      `"${lead.email.replace(/"/g, '""')}"`,
      `"${lead.budget}"`,
      `"${lead.status}"`,
      `"${lead.message.replace(/"/g, '""').replace(/\n/g, ' ')}"`,
      `"${new Date(lead.createdAt).toISOString()}"`
    ]);

    const csvContent = [headers.join(','), ...rows.map((row) => row.join(','))].join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=LeadDesk_Leads_Export.csv');
    return res.status(200).send(csvContent);
  } catch (error) {
    console.error('[CSV Export Error]:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to export CSV.'
    });
  }
};

module.exports = {
  createLead,
  getLeads,
  updateLeadStatus,
  getLeadStats,
  exportLeadsCSV
};

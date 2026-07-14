import React, { useState, useRef } from 'react';
import { 
  X, 
  Search, 
  ChevronDown, 
  Plus, 
  Info, 
  CheckCircle,
  Paperclip,
  Upload,
  User,
  ClipboardList
} from 'lucide-react';
import { Customer, Interaction } from '../types';

interface NewInteractionModalProps {
  customers: Customer[];
  onClose: () => void;
  onSubmit: (interaction: Omit<Interaction, 'id' | 'timestamp' | 'date'>) => void;
}

export const NewInteractionModal: React.FC<NewInteractionModalProps> = ({
  customers,
  onClose,
  onSubmit
}) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [customerSearch, setCustomerSearch] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  
  const [type, setType] = useState<'Call' | 'Email' | 'Chat' | 'In-person'>('Call');
  const [priority, setPriority] = useState<'Low' | 'Med' | 'High'>('Med');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState<string[]>(['billing', 'support']);
  const [newTagInput, setNewTagInput] = useState('');
  const [showTagInput, setShowTagInput] = useState(false);

  // File Upload states
  const [attachedFile, setAttachedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Search filter for suggestion list
  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(customerSearch.toLowerCase()) ||
    c.email.toLowerCase().includes(customerSearch.toLowerCase())
  );

  const handleCustomerSelect = (customer: Customer) => {
    setSelectedCustomer(customer);
    setCustomerSearch(customer.name);
    setShowDropdown(false);
    // Proceed automatically or let user click Next. Let's make it smooth!
  };

  const handleAddTag = (e: React.FormEvent) => {
    e.preventDefault();
    const tag = newTagInput.trim().toLowerCase().replace('#', '');
    if (tag && !tags.includes(tag)) {
      setTags([...tags, tag]);
    }
    setNewTagInput('');
    setShowTagInput(false);
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(t => t !== tagToRemove));
  };

  // Drag and drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setAttachedFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setAttachedFile(e.target.files[0]);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const customerName = selectedCustomer ? selectedCustomer.name : (customerSearch || 'Anonymous Customer');
    const customerId = selectedCustomer ? selectedCustomer.id : 'CR-GUEST';
    const customerInitials = customerName
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    // Map Category based on type/tags
    let category: any = 'General Inquiry';
    if (tags.includes('billing') || tags.includes('refund')) {
      category = 'Billing Dispute';
    } else if (tags.includes('technical') || tags.includes('escalation')) {
      category = 'Technical Support';
    } else if (tags.includes('feedback')) {
      category = 'Feedback';
    } else if (type === 'Call') {
      category = 'Onboarding Call';
    }

    onSubmit({
      customerId,
      customerName,
      customerInitials,
      category,
      status: priority === 'High' ? 'Urgent' : 'Pending',
      priority,
      description,
      tags,
      fileAttachment: attachedFile ? attachedFile.name : undefined
    });
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 overflow-y-auto flex items-start justify-center p-4 pt-10 pb-20 animate-fade-in">
      <div className="bg-white rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl border border-gray-100 flex flex-col">
        
        {/* Modal Header */}
        <header className="bg-white border-b border-gray-100 sticky top-0 z-10">
          <div className="flex items-center justify-between px-6 h-16">
            <div className="flex items-center gap-3">
              <button 
                onClick={onClose}
                className="hover:bg-gray-100 p-2 rounded-full transition-colors active:scale-95 text-gray-700"
                type="button"
              >
                <X className="w-5 h-5" />
              </button>
              <h1 className="font-bold text-lg text-gray-900">New Interaction</h1>
            </div>
            
            <div className="flex items-center gap-3">
              <button 
                onClick={onClose}
                className="text-gray-500 hover:text-black font-semibold text-xs tracking-wider uppercase px-4 py-2 hover:bg-gray-50 rounded-xl transition-all"
                type="button"
              >
                Cancel
              </button>
              <button 
                onClick={handleFormSubmit}
                disabled={step === 1 && !selectedCustomer && !customerSearch.trim()}
                className="bg-black hover:bg-gray-900 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-xs tracking-wider uppercase px-6 py-2.5 rounded-xl transition-all shadow-md shadow-gray-100"
                type="button"
              >
                {step === 1 ? 'Next' : 'Submit'}
              </button>
            </div>
          </div>
        </header>

        {/* Step Indicator Progress Bar */}
        <div className="px-10 py-5 bg-gray-50/50 border-b border-gray-100/50 flex items-center justify-between">
          <button 
            type="button"
            onClick={() => setStep(1)}
            className="flex items-center gap-2 text-left focus:outline-none"
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-colors ${
              step === 1 ? 'bg-black text-white' : 'bg-teal-50 text-teal-800'
            }`}>
              1
            </div>
            <span className={`font-semibold text-xs transition-colors ${
              step === 1 ? 'text-black' : 'text-teal-700'
            }`}>
              Customer Details
            </span>
          </button>
          
          <div className="flex-grow h-0.5 mx-4 bg-gray-200"></div>
          
          <button 
            type="button"
            onClick={() => {
              if (selectedCustomer || customerSearch.trim()) setStep(2);
            }}
            disabled={!selectedCustomer && !customerSearch.trim()}
            className="flex items-center gap-2 text-left focus:outline-none disabled:opacity-50"
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-colors ${
              step === 2 ? 'bg-black text-white' : 'bg-gray-100 text-gray-400'
            }`}>
              2
            </div>
            <span className={`font-semibold text-xs transition-colors ${
              step === 2 ? 'text-black' : 'text-gray-400'
            }`}>
              Issue Info
            </span>
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 md:p-8 space-y-6">
          <form onSubmit={handleFormSubmit} className="space-y-6">
            
            {/* STEP 1: Customer details */}
            {step === 1 && (
              <div className="space-y-6">
                <div className="flex items-center gap-2 text-gray-900 mb-2">
                  <User className="w-5 h-5 text-gray-500" />
                  <h2 className="font-bold text-lg">Customer Identity</h2>
                </div>

                <div className="relative">
                  <label className="text-xs font-bold text-gray-500 mb-2 block uppercase tracking-wide" htmlFor="customerSearch">
                    Customer Name / Search
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                      <Search className="w-4.5 h-4.5" />
                    </span>
                    <input 
                      type="text"
                      id="customerSearch"
                      value={customerSearch}
                      onChange={(e) => {
                        setCustomerSearch(e.target.value);
                        setShowDropdown(true);
                        if (selectedCustomer && e.target.value !== selectedCustomer.name) {
                          setSelectedCustomer(null);
                        }
                      }}
                      onFocus={() => setShowDropdown(true)}
                      placeholder="Type name or email to search..."
                      className="w-full pl-11 pr-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:border-black focus:ring-1 focus:ring-black outline-none transition-all placeholder:text-gray-400 font-medium text-sm"
                    />
                  </div>

                  {/* Customer Search AutoComplete Suggestions Dropdown */}
                  {showDropdown && customerSearch.trim() && (
                    <div className="absolute w-full mt-1.5 bg-white border border-gray-200 rounded-xl shadow-xl z-20 overflow-hidden divide-y divide-gray-50 max-h-56 overflow-y-auto">
                      {filteredCustomers.length > 0 ? (
                        filteredCustomers.map((c) => (
                          <div 
                            key={c.id}
                            onClick={() => handleCustomerSelect(c)}
                            className="p-3.5 hover:bg-gray-50 cursor-pointer flex items-center gap-3 transition-colors"
                          >
                            <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center font-bold text-xs shrink-0">
                              {c.name.slice(0, 2).toUpperCase()}
                            </div>
                            <div>
                              <div className="font-semibold text-sm text-gray-900">{c.name}</div>
                              <div className="text-[10px] text-gray-400 mt-0.5">{c.email} • {c.id}</div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div 
                          onClick={() => {
                            setSelectedCustomer(null);
                            setShowDropdown(false);
                          }}
                          className="p-4 text-center text-xs text-gray-400 font-semibold cursor-pointer hover:bg-gray-50"
                        >
                          No pre-registered customer. Logging as Guest Guest.
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {selectedCustomer && (
                  <div className="p-4 bg-teal-50/50 border border-teal-100 rounded-xl flex items-center gap-4 animate-fade-in">
                    <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center font-bold text-teal-800 text-sm">
                      {selectedCustomer.name.slice(0,2).toUpperCase()}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-gray-900">{selectedCustomer.name}</h4>
                      <p className="text-xs text-teal-700 mt-0.5">{selectedCustomer.tier} Partner • {selectedCustomer.location}</p>
                    </div>
                  </div>
                )}

                <div className="flex justify-end pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      if (selectedCustomer || customerSearch.trim()) setStep(2);
                    }}
                    disabled={!selectedCustomer && !customerSearch.trim()}
                    className="bg-black hover:bg-gray-900 disabled:opacity-40 text-white font-bold text-xs tracking-wider uppercase px-8 py-3 rounded-xl transition-all shadow-md"
                  >
                    Continue to Issue Info
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: Issue Logistics & Attachment */}
            {step === 2 && (
              <div className="space-y-6 animate-fade-in">
                
                {/* Logistics Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Interaction Type dropdown */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 block uppercase tracking-wide" htmlFor="type">
                      Interaction Type
                    </label>
                    <div className="relative">
                      <select 
                        id="type"
                        value={type}
                        onChange={(e) => setType(e.target.value as any)}
                        className="w-full appearance-none pl-4 pr-10 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:border-black focus:ring-1 focus:ring-black outline-none transition-all font-medium text-sm"
                      >
                        <option value="Call">Call</option>
                        <option value="Email">Email</option>
                        <option value="Chat">Chat</option>
                        <option value="In-person">In-person</option>
                      </select>
                      <ChevronDown className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400" />
                    </div>
                  </div>

                  {/* Priority selector buttons */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 block uppercase tracking-wide">
                      Priority Level
                    </label>
                    <div className="flex gap-2">
                      {(['Low', 'Med', 'High'] as const).map((p) => {
                        const isChecked = priority === p;
                        let customClass = '';
                        if (isChecked) {
                          if (p === 'Low') {
                            customClass = 'bg-gray-100 border-black text-black';
                          } else if (p === 'Med') {
                            customClass = 'bg-gray-100 border-black text-black font-semibold ring-1 ring-black';
                          } else {
                            customClass = 'bg-red-50 border-red-500 text-red-700 ring-1 ring-red-500 font-semibold';
                          }
                        } else {
                          customClass = 'border-gray-200 text-gray-400 hover:bg-gray-50 hover:text-gray-600';
                        }

                        return (
                          <button
                            type="button"
                            key={p}
                            onClick={() => setPriority(p)}
                            className={`flex-1 text-center py-3 rounded-xl border text-xs font-bold transition-all uppercase tracking-wider ${customClass}`}
                          >
                            {p === 'Med' ? 'Med' : p}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Description Textarea */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 block uppercase tracking-wide" htmlFor="description">
                    Issue Description
                  </label>
                  <textarea 
                    id="description"
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Provide detailed notes about the customer's inquiry..."
                    className="w-full px-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:border-black focus:ring-1 focus:ring-black outline-none transition-all placeholder:text-gray-400 text-sm font-medium resize-none"
                    required
                  ></textarea>
                </div>

                {/* Drag and Drop File Upload attachment */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 block uppercase tracking-wide">
                    File Attachment (PDF / Logs / Images)
                  </label>
                  <div 
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={triggerFileSelect}
                    className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all flex flex-col items-center justify-center ${
                      isDragging 
                        ? 'border-blue-500 bg-blue-50/50' 
                        : attachedFile 
                        ? 'border-teal-500 bg-teal-50/20' 
                        : 'border-gray-200 hover:bg-gray-50/50 hover:border-gray-300'
                    }`}
                  >
                    <input 
                      type="file" 
                      ref={fileInputRef}
                      onChange={handleFileSelect}
                      className="hidden" 
                      accept=".pdf,.png,.jpg,.jpeg,.txt"
                    />
                    {attachedFile ? (
                      <div className="space-y-1 flex flex-col items-center">
                        <Paperclip className="w-8 h-8 text-teal-600" />
                        <p className="text-xs font-bold text-gray-800">{attachedFile.name}</p>
                        <p className="text-[10px] text-gray-400">{(attachedFile.size / 1024).toFixed(1)} KB • Click to replace</p>
                      </div>
                    ) : (
                      <div className="space-y-1 flex flex-col items-center">
                        <Upload className="w-8 h-8 text-gray-400 mb-1" />
                        <p className="text-xs font-bold text-gray-700">Drag & drop files here, or click to select</p>
                        <p className="text-[10px] text-gray-400">Supports PDF, PNG, JPG, TXT (Max 5MB)</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Tags block */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 block uppercase tracking-wide">
                    Tags
                  </label>
                  <div className="flex flex-wrap gap-2 items-center">
                    {tags.map((tag) => (
                      <span 
                        key={tag} 
                        className="inline-flex items-center gap-1 bg-gray-100 border border-gray-200/50 px-3 py-1 rounded-full text-xs font-semibold text-gray-700"
                      >
                        #{tag}
                        <button 
                          onClick={() => handleRemoveTag(tag)}
                          className="text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
                          type="button"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </span>
                    ))}
                    
                    {showTagInput ? (
                      <form onSubmit={handleAddTag} className="inline-flex items-center">
                        <input 
                          type="text"
                          value={newTagInput}
                          onChange={(e) => setNewTagInput(e.target.value)}
                          onBlur={() => {
                            if (!newTagInput.trim()) setShowTagInput(false);
                          }}
                          autoFocus
                          placeholder="tag..."
                          className="px-3 py-1 text-xs border border-gray-200 rounded-full focus:outline-none focus:ring-1 focus:ring-black w-20 bg-white"
                        />
                      </form>
                    ) : (
                      <button 
                        onClick={() => setShowTagInput(true)}
                        className="inline-flex items-center gap-1 border border-dashed border-gray-300 px-3 py-1 rounded-full text-xs font-bold text-gray-500 hover:bg-gray-50 transition-colors"
                        type="button"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add Tag
                      </button>
                    )}
                  </div>
                </div>

                {/* Helpful Hint banner */}
                <div className="p-4 bg-blue-50 text-blue-800 rounded-xl flex gap-3 items-start border border-blue-100/50">
                  <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <p className="text-xs leading-relaxed font-medium">
                    Recording detailed notes helps colleagues provide better support if this customer reaches out again. Priority level influences service level agreement (SLA) timers.
                  </p>
                </div>

                <div className="flex gap-3 justify-end pt-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs tracking-wider uppercase px-6 py-3 rounded-xl transition-all"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="bg-black hover:bg-gray-900 text-white font-bold text-xs tracking-wider uppercase px-8 py-3 rounded-xl transition-all shadow-md shadow-gray-100"
                  >
                    Log Interaction
                  </button>
                </div>

              </div>
            )}

          </form>
        </div>

      </div>
    </div>
  );
};

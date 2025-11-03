import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { addBatch } from '../store/slices/produceSlice'
import apiService from '../services/apiService'
import NeonInput from '../components/inputs/NeonInput'
import { validateForm, validators } from '../utils/validation'

function ProduceRegistration() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    produceName: '',
    quantity: '',
    unit: 'kg',
    location: '',
    harvestDate: '',
    images: []
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
    if (errors[name]) {
      setErrors({ ...errors, [name]: null })
    }
  }

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files)
    setFormData({ ...formData, images: [...formData.images, ...files] })
  }

  const handleNext = () => {
    if (step === 1) {
      const schema = {
        produceName: [validators.required],
        quantity: [validators.required, validators.numeric, validators.positive],
        location: [validators.required],
        harvestDate: [validators.required]
      }
      const validation = validateForm(formData, schema)
      if (!validation.isValid) {
        setErrors(validation.errors)
        return
      }
      setStep(2)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const batch = await apiService.createBatch(formData)
      dispatch(addBatch(batch))
      navigate(`/batch/${batch.id}`)
    } catch (error) {
      setErrors({ submit: error.message })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-cream pb-24 safe-area-top safe-area-bottom">
      <div className="bg-cream border-b-2 border-green-border p-4 safe-area-top">
        <button
          onClick={() => navigate(-1)}
          className="text-2xl mb-4 tap-target text-green-primary"
          aria-label="Go back"
        >
          ←
        </button>
        <h1 className="text-2xl font-semibold text-green-primary">{t('produce.registration')}</h1>
        <div className="flex justify-center gap-2 mt-4">
          {[1, 2].map((s) => (
            <div
              key={s}
              className={`h-1 w-12 rounded-full ${
                step >= s ? 'bg-green-primary' : 'bg-green-border/30'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="p-4 space-y-4">
        <form onSubmit={step === 2 ? handleSubmit : (e) => { e.preventDefault(); handleNext(); }}>
          {step === 1 ? (
            <div className="space-y-4">
              <NeonInput
                label={t('produce.name')}
                name="produceName"
                value={formData.produceName}
                onChange={handleChange}
                error={errors.produceName}
                required
              />

              <div className="grid grid-cols-2 gap-4">
                <NeonInput
                  label={t('produce.quantity')}
                  name="quantity"
                  type="number"
                  value={formData.quantity}
                  onChange={handleChange}
                  error={errors.quantity}
                  required
                />
                <div>
                  <label className="block text-sm font-medium mb-2 text-green-primary">
                    {t('produce.unit')}
                  </label>
                  <select
                    name="unit"
                    value={formData.unit}
                    onChange={handleChange}
                    className="input-field"
                  >
                    <option value="kg">kg</option>
                    <option value="tons">tons</option>
                  </select>
                </div>
              </div>

              <NeonInput
                label={t('produce.location')}
                name="location"
                value={formData.location}
                onChange={handleChange}
                error={errors.location}
                required
              />

              <NeonInput
                label={t('produce.harvestDate')}
                name="harvestDate"
                type="date"
                value={formData.harvestDate}
                onChange={handleChange}
                error={errors.harvestDate}
                required
              />
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-green-primary">
                  {t('produce.uploadImages')}
                </label>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="input-field"
                />
              </div>

              {formData.images.length > 0 && (
                <div className="grid grid-cols-3 gap-2">
                  {formData.images.map((img, i) => (
                    <div key={i} className="aspect-square bg-green-border/20 rounded-lg border-2 border-green-border flex items-center justify-center">
                      <span className="text-2xl">📷</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="card">
                <h3 className="font-semibold text-green-primary mb-2">{t('produce.qrPreview')}</h3>
                <div className="bg-cream-light border-2 border-green-border p-4 rounded-lg flex items-center justify-center">
                  <span className="text-6xl">📱</span>
                </div>
                <p className="text-xs text-green-primary/60 mt-2 text-center">QR Code will be generated</p>
              </div>
            </div>
          )}

          {errors.submit && (
            <p className="text-sm text-red-600 mb-4">{errors.submit}</p>
          )}

          <div className="flex gap-4 mt-6">
            {step === 2 && (
              <button
                type="button"
                onClick={() => setStep(1)}
                className="btn-secondary flex-1"
              >
                {t('common.back')}
              </button>
            )}
            <button
              type="submit"
              disabled={loading}
              className="btn-primary flex-1"
            >
              {loading ? t('common.loading') : step === 1 ? t('common.next') : t('common.submit')}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ProduceRegistration
